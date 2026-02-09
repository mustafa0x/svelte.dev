<script>
	let { Component, route_data, matches, is_404, key } = $props()

	const layout_matches = $derived.by(() => matches?.filter(m => m.type === 'layout' && m.layout) ?? [])

	const AppLayout = $derived(layout_matches[0]?.layout?.default ?? null)
	const AppLayoutData = $derived(layout_matches[0]?.data ?? null)

	const DocsLayout = $derived(layout_matches[1]?.layout?.default ?? null)
	const DocsLayoutData = $derived(layout_matches[1]?.data ?? null)
</script>

{#if AppLayout}
	<AppLayout data={AppLayoutData} {matches}>
		{#snippet children()}
			{#if DocsLayout}
				<DocsLayout data={DocsLayoutData} {matches}>
					{#snippet children()}
						{#if Component}
							{#key key}
								<Component data={route_data} {matches} {is_404} />
							{/key}
						{/if}
					{/snippet}
				</DocsLayout>
			{:else}
				{#if Component}
					{#key key}
						<Component data={route_data} {matches} {is_404} />
					{/key}
				{/if}
			{/if}
		{/snippet}
	</AppLayout>
{:else}
	{#if Component}
		{#key key}
			<Component data={route_data} {matches} {is_404} />
		{/key}
	{/if}
{/if}
