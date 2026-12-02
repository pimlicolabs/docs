/**
 * Google Analytics 4 for the docs. The measurement ID comes from this
 * script's own `?id=` (vocs.config.ts adds the tag only when NEXT_PUBLIC_GA_ID
 * is set at build time).
 *
 * Runs from page load with cookies, like PostHog on the docs and GA on
 * www.pimlico.io. The _ga cookie lands on .pimlico.io, so a visitor moving
 * between docs and www is one user in the shared property. Page views after
 * client-side navigations come from GA4's enhanced measurement (browser
 * history events).
 */
;(function () {
	const script = document.currentScript
	const id = script && new URL(script.src).searchParams.get('id')
	if (!id) return
	window.dataLayer = window.dataLayer || []
	// gtag.js reads the `arguments` object itself, not an array.
	window.gtag = function gtag() {
		// biome-ignore lint/complexity/noArguments: gtag.js requires the arguments object.
		window.dataLayer.push(arguments)
	}
	window.gtag('js', new Date())
	window.gtag('config', id)
	const tag = document.createElement('script')
	tag.async = true
	tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
	document.head.appendChild(tag)
})()
