// The name and addresses in one place, as the app's src/islands/brand.tsx keeps APP_NAME.
// Plain text writes "LMAB"; the logo is the lamb over LM / AB (docs/naming.md in the app).
export const APP_NAME = 'LMAB';
export const APP_TAGLINE = "Let's Make A Band";
/** The app itself: every "Ouvrir l'app" goes there. */
export const APP_URL = 'https://lmab.app/';
/** This site. Used for the canonical link and the share card. */
export const SITE_URL = 'https://letsmakeaband.com';
/** Where a band asks to join (the app is on invitation only): the form's fallback, when the page's script can't run. */
export const CONTACT_EMAIL = 'contact@letsmakeaband.com';
/**
 * « Demander un lien » posts here: the app's production backend (roadbook convex/http.ts → bandRequests.ts), which
 * lists the request for the owners in /nouveau-groupe/ and sends them a push. PUBLIC_REQUEST_URL points it at a local
 * Convex while testing (the backend also accepts the site on localhost).
 */
export const REQUEST_URL: string = import.meta.env.PUBLIC_REQUEST_URL || 'https://cheery-jackal-240.eu-west-1.convex.site/band-request';
