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
    lead: "Les dates, les voyages, les répètes, les setlists et les paroles. Dans une seule app, sur le téléphone de chaque membre, faite pour être lue d'un coup d'œil dans le van, en loge ou sur le pied de micro.",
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
    note: 'Sur invitation · En français et en anglais · iPhone et Android, sans store',
    langLabel: 'Langue',
    notFound: 'Page introuvable',
    notFoundText: 'Cette adresse ne mène nulle part.',
    notFoundBack: "Retour à l'accueil",
  },
  en: {
    description: "The band's app: dates, day sheets, travel, rehearsals, setlists and lyrics, on everyone's phone.",
    lead: 'Dates, travel, rehearsals, setlists and lyrics. One app, on every member’s phone, made to be read at a glance in the van, backstage or on the mic stand.',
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
    note: 'By invitation · In English and French · iPhone and Android, no app store',
    langLabel: 'Language',
    notFound: 'Page not found',
    notFoundText: 'This address doesn’t lead anywhere.',
    notFoundBack: 'Back to the home page',
  },
} satisfies Record<Lang, unknown>;
