<script module>
	// Navgo route hooks live next to the component (per navgo/llms.txt).
	// This runs for every `/docs/:topic/...` child and provides sidebar data.
	export function loader({ params }) {
		return {
			topic: `/_docs/topic/${params.topic}.json`,
		}
	}
</script>

<script>
	// `data` here is the loader output for this layout match (nav.to.matches[*].data).
	let { data, children } = $props()

	// The layout loader returns `{ topic: ...json }`.
	const topic = $derived(data?.topic ?? null)
</script>

<div class="docs">
	<aside class="sidebar" aria-label="Docs">
		{#if topic?.sections}
			<ul class="sections">
				{#each topic.sections as section}
					<li class="section">
						<div class="section-title">{section.metadata.title}</div>
						<ul class="pages">
							{#each section.children as page}
								<li>
									<a href="/{page.slug}">{page.metadata.title}</a>
								</li>
							{/each}
						</ul>
					</li>
				{/each}
			</ul>
		{:else}
			<div class="loading">Loading...</div>
		{/if}
	</aside>

	<section class="content">
		{@render children?.()}
	</section>
</div>

<style>
	.docs {
		display: grid;
		grid-template-columns: 1fr;
	}

	.sidebar {
		display: none;
		background: var(--sk-bg-2);
		border-right: 1px solid var(--sk-border);
	}

	.content {
		padding: var(--sk-page-padding-top) var(--sk-page-padding-side) var(--sk-page-padding-bottom);
		max-width: var(--sk-page-content-width);
		margin: 0 auto;
		width: 100%;
		box-sizing: border-box;
	}

	@media (min-width: 900px) {
		.docs {
			grid-template-columns: 28rem 1fr;
		}

		.sidebar {
			display: block;
			position: sticky;
			top: 0;
			height: 100vh;
			overflow: auto;
			padding: 2rem 1.6rem;
		}

		.content {
			margin: 0;
			max-width: none;
		}
	}

	.sections {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.section {
		margin-bottom: 1.6rem;
	}

	.section-title {
		font: var(--sk-font-ui-medium);
		margin-bottom: 0.6rem;
	}

	.pages {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.pages a {
		font: var(--sk-font-body-small);
		color: inherit;
		text-decoration: none;
		display: block;
		padding: 0.2rem 0;
	}

	.pages a:hover {
		text-decoration: underline;
	}
</style>
