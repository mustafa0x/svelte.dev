<script>
	import { onMount } from 'svelte'

	let { matches, is_404 } = $props()

	function get_topic_data() {
		const m = matches?.find(m => m.type === 'layout' && m.layout && m.data?.topic)
		return m?.data?.topic ?? null
	}

	onMount(() => {
		const topic = get_topic_data()
		const dest = topic?.first_page_slug ? `/${topic.first_page_slug}` : null
		if (dest) window.navgo?.goto?.(dest, { replace: true })
	})
</script>

<svelte:head>
	<title>Docs • Svelte</title>
</svelte:head>

{#if is_404}
	<h1>Not found</h1>
	<p>Unknown docs topic.</p>
{:else}
	<p>Redirecting...</p>
{/if}
