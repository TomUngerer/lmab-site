// letsmakeaband.com/demandes: the « Voir les demandes » button in the owners' e-mail (roadbook convex/lib/mail.ts),
// sent on to the app's page. Same reason as lien/[token].js: the e-mail's links stay on its own domain.
export function onRequestGet() {
	return Response.redirect("https://lmab.app/demandes/", 302)
}
