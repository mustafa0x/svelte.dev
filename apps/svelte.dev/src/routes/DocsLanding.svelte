<script>
	import { onMount } from 'svelte'

	// The old Svelte 3 docs used one giant docs page for everything, with hashes marking sections.
	// This mapping does a best effort to redirect to the new docs.
	const mappings = [
		['before-we-begin', 'overview'],
		['getting-started', 'overview'],
		['component-format', 'svelte-files'],
		['template-syntax-if', 'if'],
		['template-syntax-each', 'each'],
		['template-syntax-await', 'await'],
		['template-syntax-key', 'key'],
		['template-syntax-element-directives', 'basic-markup'],
		['template-syntax-element-directives-bind', 'bindings'],
		['template-syntax-element-directives-class', 'class'],
		['template-syntax-element-directives-style', 'style'],
		['template-syntax-element-directives-use-action', 'use'],
		['template-syntax-element-directives-transition-fn', 'transition'],
		['template-syntax-element-directives-in-fn-out-fn', 'in-and-out'],
		['template-syntax-element-directives-animate-fn', 'animate'],
		['template-syntax-component-directives', 'basic-markup'],
		['template-syntax-svelte', 'svelte-window'],
		['template-syntax', 'basic-markup'],
		['run-time-svelte-store', 'svelte-store'],
		['run-time-svelte-motion', 'svelte-motion'],
		['run-time-svelte-transition', 'svelte-transition'],
		['run-time-svelte-animate', 'svelte-animate'],
		['run-time-svelte-easing', 'svelte-easing'],
		['run-time-client-side-component-api', 'imperative-component-api'],
		['run-time-custom-element-api', 'custom-elements'],
		['run-time-server-side-component-api', 'imperative-component-api'],
		['run-time-svelte', 'svelte'],
		['run-time', 'svelte'],
		['compile-time', 'svelte-compiler'],
		['accessibility-warnings', 'compiler-warnings'],
	]

	function get_url_to_redirect_to() {
		const hash = location.hash.replace(/^#/i, '')
		if (!hash) return

		for (const [old_id, new_id] of mappings) {
			if (hash === old_id) return `/docs/svelte/${new_id}`
		}
	}

	onMount(() => {
		const redirect = get_url_to_redirect_to()
		if (redirect) {
			// Shallow replace is fine; this page exists only as a redirector for legacy hashes.
			window.navgo?.goto?.(redirect, { replace: true })
		}
	})
</script>

<svelte:head>
	<title>Docs • Svelte</title>
</svelte:head>

<div class="page">
	<h1>Documentation</h1>
	<p>
		Reference docs:
	</p>

	<div class="options">
		<a href="/docs/svelte">
			<h2>Svelte</h2>
			<p>Core Svelte reference docs.</p>
		</a>

		<a href="/docs/kit">
			<h2>SvelteKit</h2>
			<p>SvelteKit reference docs.</p>
		</a>

		<a href="/docs/cli">
			<h2>SV (CLI)</h2>
			<p>Svelte CLI reference docs.</p>
		</a>

		<a href="/docs/mcp">
			<h2>MCP</h2>
			<p>Model Context Protocol (MCP) docs.</p>
		</a>

		<a href="/docs/llms">
			<h2>LLMs</h2>
			<p>Plaintext docs exports for tooling.</p>
		</a>

		<a href="https://v4.svelte.dev" class="external">
			<h2>Old docs</h2>
			<p>Svelte 3/4 docs site.</p>
		</a>
	</div>
</div>

<style>
	.page {
		padding: var(--sk-page-padding-top) var(--sk-page-padding-side);
		max-width: var(--sk-page-content-width);
		box-sizing: content-box;
		margin: auto;
		text-wrap: balance;
	}

	.options a {
		display: block;
		color: inherit;
		margin: 1em -1.6rem;
		padding: 1.6rem;
		background-color: var(--sk-bg-1);
		border-radius: var(--sk-border-radius);

		&:hover {
			background-color: var(--sk-bg-2);
			filter: drop-shadow(1px 2px 4px rgb(0 0 0 / 0.1));
			text-decoration: none;
			transform: var(--safari-fix);
			-webkit-transform: var(--safari-fix);

			h2 {
				text-decoration: underline;
			}
		}

		h2 {
			position: relative;
			padding-right: 4rem;

			&::after {
				content: '';
				position: absolute;
				width: 3rem;
				height: 3rem;
				top: 0.2rem;
				right: 0;

				background: var(--sk-fg-accent);
				mask: url(icons/arrow-right) no-repeat 100% 50%;
				mask-size: 100%;
			}

			.external &::after {
				mask-image: url(icons/external-link);
			}
		}

		p:last-child {
			margin-bottom: 0;
		}

		@media (min-width: 480px) {
			margin: 1em -2.4rem;
			padding: 2.4rem;
		}
	}
</style>
