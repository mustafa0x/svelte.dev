<script module>
	export function loader({ params }) {
		const path = params['*'] || ''
		return {
			page: `/_docs/page/${params.topic}/${path}.json`,
		}
	}
</script>

<script>
	let { data, is_404 } = $props()

	const doc = $derived(data?.page?.document ?? null)
	const title = $derived(doc?.metadata?.title ?? 'Docs')
</script>

<svelte:head>
	<title>{title} • Docs</title>
	<meta name="description" content="{title} documentation" />
</svelte:head>

{#if is_404}
	<h1>Not found</h1>
	<p>This docs page does not exist.</p>
{:else if doc}
	<article class="doc">
		<header class="head">
			<nav class="crumbs" aria-label="Breadcrumb">
				<a href="/docs">Docs</a>
				<span class="sep">/</span>
				<a href="/docs/{doc.slug.split('/')[1]}">{doc.slug.split('/')[1]}</a>
			</nav>
			<h1>{doc.metadata.title}</h1>
		</header>

		<div class="body">
			{@html doc.body_html}
		</div>

		<footer class="pager">
			{#if doc.prev}
				<a class="prev" href="/{doc.prev.slug}">← {doc.prev.title}</a>
			{/if}
			{#if doc.next}
				<a class="next" href="/{doc.next.slug}">{doc.next.title} →</a>
			{/if}
		</footer>
	</article>
{:else}
	<p>Loading...</p>
{/if}

<style>
	.doc {
		max-width: 80rem;
	}

	.head h1 {
		margin: 0.4rem 0 1.6rem;
	}

	.crumbs {
		font: var(--sk-font-ui-small);
		color: var(--sk-fg-2);
	}

	.crumbs a {
		color: inherit;
		text-decoration: none;
	}

	.crumbs a:hover {
		text-decoration: underline;
	}

	.sep {
		padding: 0 0.4rem;
	}

	.body :global(img) {
		max-width: 100%;
	}

	.pager {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid var(--sk-border);
	}

	.pager a {
		font: var(--sk-font-ui-medium);
		color: inherit;
		text-decoration: none;
	}

	.pager a:hover {
		text-decoration: underline;
	}
</style>
