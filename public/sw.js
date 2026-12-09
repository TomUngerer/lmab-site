// LMAB service worker: keeps the app shell on the phone so it opens instantly
// and still loads with bad venue Wi-Fi. Data comes live from Convex and is never cached here.
// __BUILD__ is replaced at build time with a fingerprint of the built site (astro.config.mjs),
// so every deploy that changes the app gets a fresh cache and phones drop the old pages.
const CACHE = 'roadbook-__BUILD__';
const SHELL = ['/', '/avancement/', '/voyages/', '/contacts/', '/repertoire/', '/setlists/', '/accords/', '/entrainement/', '/studio/', '/materiel/', '/merch/', '/frais/', '/compta/', '/repeter/', '/groupe/', '/fiche-technique/', '/tournees/', '/plus/', '/date/', '/tournee/', '/profil/', '/modifier/', '/dates/', '/manifest.webmanifest', '/icon-192.png', '/favicon.png', '/favicon-32.png', '/lmab-lamb.webp', '/leather-pattern.webp'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Hashed build assets never change: cache first.
  // But only keep the real file. While a deploy is still reaching Cloudflare (or for a file that's gone),
  // the server can answer a script's URL with an HTML page and a 200; stored, that page would blank every
  // screen until the next build (it happened on 2026-11-06). An HTML answer is never stored, and one
  // already stored is skipped and fetched again. The browser's own HTTP cache can hold the same bad answer
  // (Cloudflare marks build files fresh for 8 hours), so an HTML answer is fetched once more past it;
  // `reload` also overwrites the browser's copy.
  if (url.pathname.startsWith('/_astro/')) {
    const isPage = (res) => (res.headers.get('content-type') || '').includes('text/html');
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit && !isPage(hit)) return hit;
        return fetch(req).then((res) => (isPage(res) ? fetch(req, { cache: 'reload' }) : res)).then((res) => {
          if (res.ok && !isPage(res)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        });
      }),
    );
    return;
  }

  // Pages: network first so updates show up, but give up after 2.5 s on bad venue Wi-Fi
  // and open the cached copy instead (the app then shows its last saved data).
  if (req.mode === 'navigate') {
    const cached = () => caches.match(url.pathname).then((hit) => hit ?? caches.match('/'));
    event.respondWith(
      new Promise((resolve) => {
        let done = false;
        const timer = setTimeout(() => {
          cached().then((hit) => { if (!done && hit) { done = true; resolve(hit); } });
        }, 2500);
        fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(url.pathname, copy));
            }
            if (!done) { done = true; clearTimeout(timer); resolve(res); }
          })
          .catch(() => {
            clearTimeout(timer);
            cached().then((hit) => { if (!done) { done = true; resolve(hit ?? Response.error()); } });
          });
      }),
    );
  }
});

// Notifications (Web Push, sent by convex/pushSend.ts): show them, and open the date when tapped.
self.addEventListener('push', (event) => {
  let n = {};
  try { n = event.data ? event.data.json() : {}; } catch { n = { body: event.data?.text() }; }
  event.waitUntil(
    self.registration.showNotification(n.title || 'LMAB', {
      body: n.body || '',
      tag: n.tag,
      renotify: Boolean(n.tag),
      icon: '/icon-192.png',
      data: { url: n.url || '/' },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || '/', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      const win = wins.find((w) => 'focus' in w);
      if (win) return win.navigate(url).then((w) => (w ?? win).focus());
      return self.clients.openWindow(url);
    }),
  );
});
