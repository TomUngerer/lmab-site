// The site in two languages, as the app is (its tr('fr', 'en')): French at /, English at /en/. Every word on the
// page lives here, so the two pages can't drift apart.
export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** Each language's page. */
export const homeHref: Record<Lang, string> = { fr: '/', en: '/en/' };
/** Each language's own name for itself, read out for the switch's FR / EN. */
export const langName: Record<Lang, string> = { fr: 'Français', en: 'English' };

export const copy = {
  fr: {
    description: "L'app du groupe : dates, feuilles de route, voyages, répètes, setlists et paroles, sur le téléphone de chacun.",
    // What it is first (the logo only names it), then what it ends: PRODUCT.md's « Product Purpose ».   keeps « : »
    // off the start of a line.
    lead: "L'app du groupe : les dates, les voyages, les répètes, les setlists et les paroles, sur le téléphone de chacun. Fini de fouiller les messages et les tableurs pour savoir où être, quand, et quoi jouer ou chanter.",
    ask: 'Demander un lien',
    askSubject: 'Un lien pour mon groupe',
    signIn: "J'ai déjà un compte",
    form: {
      name: 'Ton nom',
      email: 'Ton e-mail',
      band: 'Le nom du groupe',
      message: 'Un mot sur le groupe (facultatif)',
      send: 'Envoyer la demande',
      sending: 'Envoi…',
      cancel: 'Annuler',
      sent: 'Demande envoyée.',
      sentText: 'Ton lien arrivera par e-mail à',
      invalid: 'Vérifie ton e-mail : il manque quelque chose.',
      failed: "L'envoi n'a pas marché. Réessaie, ou écris à",
      offline: 'Pas de connexion : réessaie quand tu as du réseau.',
    },
    // It's a web app: nothing to get from a store, and it runs on a computer as well as a phone.
    note: 'Sur invitation · En français et en anglais · Sur téléphone et ordinateur, sans store',
    langLabel: 'Langue',
    // The footer's credit, before the name. « Créée »: the app (une app) is feminine.
    credit: 'une app créée par',
    notFound: 'Page introuvable',
    notFoundText: 'Cette adresse ne mène nulle part.',
    notFoundBack: "Retour à l'accueil",
  },
  en: {
    description: "The band's app: dates, day sheets, travel, rehearsals, setlists and lyrics, on everyone's phone.",
    lead: 'The band’s app: dates, travel, rehearsals, setlists and lyrics, on everyone’s phone. No more digging through messages and spreadsheets to know where to be, when, and what to play or sing.',
    ask: 'Ask for a link',
    askSubject: 'A link for my band',
    signIn: 'I already have an account',
    form: {
      name: 'Your name',
      email: 'Your e-mail',
      band: 'Band name',
      message: 'A word about the band (optional)',
      send: 'Send the request',
      sending: 'Sending…',
      cancel: 'Cancel',
      sent: 'Request sent.',
      sentText: 'Your link will come by e-mail to',
      invalid: 'Check your e-mail address: something’s missing.',
      failed: 'That didn’t go through. Try again, or write to',
      offline: 'No connection: try again when you have signal.',
    },
    note: 'By invitation · In English and French · On phone and computer, no app store',
    langLabel: 'Language',
    credit: 'an app by',
    notFound: 'Page not found',
    notFoundText: 'This address doesn’t lead anywhere.',
    notFoundBack: 'Back to the home page',
  },
} satisfies Record<Lang, unknown>;
