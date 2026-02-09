<script>
	const left = [
		{ src: new URL('./companies/mullvad.svg', import.meta.url).href, alt: 'Mullvad logo' },
		{
			src: new URL('./companies/stack-overflow.svg', import.meta.url).href,
			alt: 'Stack Overflow logo',
		},
		{ src: new URL('./companies/yelp.svg', import.meta.url).href, alt: 'Yelp logo' },
		{ src: new URL('./companies/square.svg', import.meta.url).href, alt: 'Square logo' },
		{ src: new URL('./companies/apple.svg', import.meta.url).href, alt: 'Apple logo' },
	]

	const right = [
		{ src: new URL('./companies/spotify.svg', import.meta.url).href, alt: 'Spotify logo' },
		{ src: new URL('./companies/nyt.svg', import.meta.url).href, alt: 'New York Times logo' },
		{ src: new URL('./companies/ikea.svg', import.meta.url).href, alt: 'Ikea logo' },
		{ src: new URL('./companies/decathlon.svg', import.meta.url).href, alt: 'Decathlon logo' },
		{ src: new URL('./companies/1password.svg', import.meta.url).href, alt: '1password logo' },
	]
</script>

<div class="companies">
	<div class="wing">
		<div class="logos">
			{#each left as logo}
				<img class="logo" src={logo.src} alt={logo.alt} loading="lazy" />
			{/each}
		</div>
	</div>
	<h2>used by companies you’ve heard of</h2>
	<div class="wing">
		<div class="logos">
			{#each right as logo}
				<img class="logo" src={logo.src} alt={logo.alt} loading="lazy" />
			{/each}
		</div>
	</div>
</div>

<style>
	.companies {
		display: grid;
		gap: 1rem;
		align-items: center;
		justify-content: center;
		margin: 15rem 0 5rem 0;
		mask-size: 100%;
		mask-image: radial-gradient(ellipse 110rem 500%, white, white 70%, transparent);
		overflow: hidden;
	}

	h2 {
		width: 10em;
		text-align: center;
		justify-self: center;
		z-index: 2;
		filter: drop-shadow(0 0 1rem var(--sk-bg-1)) drop-shadow(0 0 1rem var(--sk-bg-1));
	}

	.wing {
		position: relative;
		height: 4rem;
	}

	.logos {
		display: flex;
		height: 100%;
		align-items: center;
		top: 0;
		gap: 4rem;
		opacity: 0.5;

		.logo {
			height: 100%;
			width: auto;
		}
	}

	@media (min-width: 600px) {
		.companies {
			grid-template-columns: 1fr auto 1fr;
			align-items: center;
		}

		h2 {
			position: relative;
		}

		.wing:first-child .logos {
			right: 0;
		}

		.wing:last-child .logos {
			left: 0;
		}

		.logos {
			position: absolute;
		}
	}
</style>
