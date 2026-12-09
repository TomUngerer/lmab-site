# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

A phone-first web app (PWA, added to the home screen). Mobile web, not native.

## Users

LMAB holds several bands, each fully separate, and labels above them. Sign-up is by invitation or by link only.

- **Band admins** build and maintain their band's tours: dates, venues, travel, hotels, to-dos, setlists, songs and lyrics, money per date. Admin rights come from their role in the band (Plus → Admin → Membres).
- **Band members** read what's happening today, when to leave, where they sleep, the setlist and their lyrics. **They also do advancing**: every member ticks, adds and follows up advancing to-dos, so Avancement is shared work, not admin-only. They also add gear, merch sales, bilans and release-plan steps.
- **Label people** (admin or viewer) follow the bands on their label: roster, dates, records and release plans, their own contacts and filmed live sessions. They never see a band's day sheets, travel, hotels, money, contacts, lyrics or files.
- **LMAB owners** run the service itself (Admin LMAB): they answer link requests (Demandes), start bands and labels, and read how each one started (Historique).

There are no crew or promoter accounts. Access to a band is by invitation: an admin invites an e-mail from Membres and shares the link, which works once, for 7 days, for that e-mail. Removing someone there cuts their access, notifications and calendar feed at once. A new band or label comes from an owner's link (`/creer-groupe/`, `/creer-label/`), often in answer to a request sent from the front site, letsmakeaband.com.

The outside views open without an account, through secret tokens that can be cut at any time, and show only what that token allows:

- the **fiche technique link** (`/fiche/?t=…`) for a venue or promoter: stage plot, patch, backline, hospitality, the chosen contacts, and for a date's link that night's times, bill and setlist. Never money, guest lists, hotels, notes or members' phone numbers.
- the **crew shoot sheet** (`/tournage/?t=…`) for a label's live session: when, where, who plays, the crew and the label's e-mail. Never notes, plans or anyone's phone.
- the **calendar feeds**, per tour for a band and per person for a label.

## Product Purpose

LMAB is each band's own tour book. It puts tours, day sheets, travel, hotels, contacts, advancing to-dos, setlists, songs and lyrics, gear, merch and accounts in one place the whole band can reach from their phones. It succeeds when nobody has to dig through messages or spreadsheets to know where to be, when, and what to play or sing.

For a label it is a level above its bands, not a separate product: the label reads what the bands already enter (shows, records, profile) and adds its own release plans, contacts and sessions, so nothing is typed twice.

## Positioning

- **Small and simple.** Built for independent bands and small labels, without the clutter of professional tour software such as Master Tour.
- **Lyrics and rehearsal are built in.** Setlists link to songs that carry lyrics marked by singer, and rehearsal mode shows one song at a time, filtered to a single voice. Chord sheets, training status per song and studio to-dos live there too, in the same app as the logistics.
- **Free, with no seats to pay for.** The app lives at lmab.app (the old roadbook.abideband.com redirects there); members sign in with e-mail and password.

## Operating Context

LMAB is used in five moments, all of which matter:

1. **Planning at home.** The admin builds the tour: tours, days, hotels (as stays across several nights), setlists, songs and lyrics, and to-dos. Editing happens in the app on the phone. Rows swipe left to delete and right to edit.
2. **Morning of, on the road.** In a van or train, members look up the departure time, the route and distance, the weather and the night's hotel. A push tells them when it's time to leave.
3. **At the venue.** Members check the schedule (load-in, soundcheck, doors), contacts, the guest list and the advancing checklist; afterwards they note what was played, ring up merch and write a bilan.
4. **Rehearsing and on stage.** Members use the setlist and lyrics in rehearsal mode, possibly in dim light on a phone mount or music stand. They step through songs, filter to their own voice, and enlarge the text.
5. **Releasing a record.** The band and its label each follow a release plan, with some steps shared between them.

Connectivity can be poor, so the app caches its shell and saved data offline with a service worker (cleared on sign-out).

## Capabilities and Constraints

- **Stack:** Astro (static output) with React islands, and a Convex backend (`@convex-dev/auth` password sign-in). Hosted on Cloudflare Pages; production deploys use `npm run ship`. E-mail through Resend; push through Web Push.
- **The app is the source of truth.** Never run `npm run import` against production.
- **Bands stay separate.** Every row belongs to a band (or a parent that does); access checks go through `convex/lib/auth.ts` (see `CLAUDE.md` and `docs/multi-band-audit.md`).
- **Language:** French by default; each band and each label picks French or English, and the fiche technique is translated to English automatically.
- **Days** are typed (show, travel, off, rehearsal, promo) and have a status. Concert days and travel days are shown differently.
- **Lyrics notation:**
  - `[Section]` starts a section.
  - `T:` / `R:` / `D:` assigns lines to a singer: the letter is a band member's voice letter (their first-name initial unless they chose another, never shared), and the lines take that member's colour. A tag carries on until the next tag or section.
  - Duets are written `TR:`, `RD:` and `TD:`.
  - `Tous:` / `All:` means everyone sings.
- **Calendar feeds** are served from the site domain.
- **Outside services** are called from the phone with no personal data: Open-Meteo (weather), Unsplash (town photos), Photon/OpenStreetMap (places).

## Brand Commitments

- The name is **LMAB** (Let's Make A Band), with the lamb mark. No user-visible "Roadbook" is left. The band's (or label's) name appears in the header.
- One look: dark only (Ampli), with Gaffer Orange as the only accent (see `DESIGN.md`).
- The copy is plain, short and informal (tutoiement in French). Examples are "Pas de connexion : réessaie quand tu as du réseau." and "Supprimer « … » ? C'est définitif."

## Evidence on Hand

- Real data for Abide (the first band), including the Winter 2026–27 tour, lives in the Convex database.
- Abide's repertoire of 16 songs includes lyrics imported from os.abideband.com (`scripts/lyrics-os.json`). Some songs (bloom, burn, metal goat, question) have no lyrics, and that is expected: not every song has words to show.
- The label side was built with a pilot label in mind (`docs/label.md`).
- The sample data in `src/data/` is fictional, and was used only as an import seed.
- There are no testimonials, and none should be invented.

## Product Principles

1. **Answer the question of the moment.** Each screen should answer what the band needs right now: where, when, what to play. It should not show everything at once.
2. **Make it readable at a glance on a phone,** in a van, backstage or on a stand. Information density serves scanning, not decoration.
3. **Each band is its own world, and stays simple.** Many bands share the app, but none sees another's data, and a label sees only what it's allowed to. Don't add enterprise tour-management features: if something only matters to bigger productions, leave it out.
4. **The admin edits in place.** Fixing data should be one swipe or tap from where it's shown, not a separate back-office.
5. **Rehearsal is a first-class use.** Lyrics and setlists get the same care as the logistics.

## Accessibility & Inclusion

- Members use the app in low light, such as on stage, backstage or in vehicles at night. They need strong contrast and adjustable lyric size.
- No formal standard is required. WCAG AA contrast and touch-target sizes are the working baseline.
