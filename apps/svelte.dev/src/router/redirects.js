// Client-side equivalents of the docs redirects that used to live in `src/hooks.server.js`.
// Keep this intentionally small: home + docs only.
export const redirects = new Map([
	// docs
	['/docs/accessibility-warnings', '/docs/svelte/compiler-warnings'],
	['/docs/basic-markup', '/docs/svelte/basic-markup'],
	['/docs/client-side-component-api', '/docs/svelte/legacy-component-api'],
	['/docs/custom-elements-api', '/docs/svelte/custom-elements'],
	['/docs/introduction', '/docs/svelte/overview'],
	['/docs/server-side-component-api', '/docs/svelte/legacy-component-api'],
	['/docs/special-tags', '/docs/svelte/basic-markup'],
	// ['/docs/svelte', '/docs/svelte/svelte'], - intentionally not mapped
	['/docs/svelte-action', '/docs/svelte/svelte-action'],
	['/docs/svelte-animate', '/docs/svelte/svelte-animate'],
	['/docs/svelte-compiler', '/docs/svelte/svelte-compiler'],
	['/docs/svelte-components', '/docs/svelte/svelte-files'],
	['/docs/svelte-easing', '/docs/svelte/svelte-easing'],
	['/docs/svelte-motion', '/docs/svelte/svelte-motion'],
	[
		'/docs/svelte-register',
		'https://github.com/sveltejs/svelte/blob/svelte-4/documentation/docs/06-legacy/01-svelte-register.md',
	],
	['/docs/svelte-store', '/docs/svelte/svelte-store'],
	['/docs/svelte-transition', '/docs/svelte/svelte-transition'],
	['/docs/typescript', '/docs/svelte/typescript'],
	['/docs/v4-migration-guide', '/docs/svelte/v4-migration-guide'],
	['/faq', '/docs/svelte/faq'],
])

