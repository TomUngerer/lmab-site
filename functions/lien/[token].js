// letsmakeaband.com/lien/<token>: the band link in the e-mails to bands (roadbook convex/lib/mail.ts), sent on to the
// app's /creer-groupe/. The e-mails come from letsmakeaband.com, so their links stay on it too: a sender whose links
// all point to another domain is what spam filters read as phishing.
const APP = "https://lmab.app"

export function onRequestGet({ params }) {
	const token = String(params.token ?? "")
	// The app's tokens are 64 hex characters (convex/invites.ts newToken); anything else gets the home page.
	if (!/^[a-f0-9]{16,128}$/.test(token)) return Response.redirect("https://letsmakeaband.com/", 302)
	return Response.redirect(`${APP}/creer-groupe/?t=${token}`, 302)
}
