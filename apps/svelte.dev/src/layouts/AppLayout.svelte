<script>
	let { children } = $props()
</script>

<header class="top">
	<a class="brand" href="/" aria-label="Svelte home">Svelte</a>
	<nav class="links" aria-label="Primary">
		<a href="/docs/svelte">Docs</a>
		<a href="/docs/kit">Kit</a>
		<a href="/docs/cli">CLI</a>
		<a href="/docs/mcp">MCP</a>
	</nav>
</header>

<main id="main">
	{@render children?.()}
</main>

<style>
	.top {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.2rem;
		padding: 1rem var(--sk-page-padding-side);
		background: var(--sk-bg-1);
		border-bottom: 1px solid var(--sk-border);
	}

	.brand {
		font: var(--sk-font-ui-medium);
		text-decoration: none;
		color: var(--sk-fg-1);
	}

	.links {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		justify-content: flex-end;
	}

	.links a {
		font: var(--sk-font-ui-small);
		color: var(--sk-fg-1);
		text-decoration: none;
	}

	.links a:hover {
		text-decoration: underline;
	}

	main {
		min-height: 100vh;
	}
</style>
