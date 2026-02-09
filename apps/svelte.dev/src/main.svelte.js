import '@sveltejs/site-kit/styles/index.css'

import Navgo from 'navgo'
import { mount, tick } from 'svelte'

import App from './App.svelte'
import { redirects } from './router/redirects.js'

import * as AppLayout from './layouts/AppLayout.svelte'
import * as DocsLayout from './layouts/DocsLayout.svelte'

import * as Home from './routes/Home.svelte'
import * as DocsLanding from './routes/DocsLanding.svelte'
import * as DocsTopicRedirect from './routes/DocsTopicRedirect.svelte'
import * as DocsPage from './routes/DocsPage.svelte'
import * as NotFound from './routes/NotFound.svelte'

// Apply important redirects on first load (navgo before_navigate doesn't run for the initial init()).
{
	const dest = redirects.get(location.pathname)
	if (dest) {
		if (/^https?:\/\//.test(dest)) {
			location.href = dest
		} else {
			history.replaceState(history.state, '', dest + location.search + location.hash)
		}
	}
}

const routes = [
	{
		layout: AppLayout,
		routes: [
			['/', Home],
			['/docs', DocsLanding],
			{
				layout: DocsLayout,
				loader: DocsLayout.loader,
				routes: [
					['/docs/:topic', DocsTopicRedirect],
					['/docs/:topic/*', DocsPage],
				],
			},
			['/*', NotFound],
		],
	},
]

const props = $state({
	Component: null,
	route_data: null,
	matches: [],
	is_404: false,
	key: '/',
})

function after_navigate(nav) {
	const err = nav.to?.data?.__error ?? nav.to?.matches?.find(m => m?.data?.__error)?.data?.__error
	props.is_404 = err?.status === 404
	props.route_data = nav.to?.data ?? null
	props.matches = nav.to?.matches ?? []
	props.Component = nav.to?.route?.[1]?.default ?? null
	props.key = nav.to?.url?.pathname ?? '/'
}

export const router = new Navgo(routes, {
	load_plan_defaults: {
		parse: 'json',
		cache: { strategy: 'swr', ttl: 300_000 },
	},
	before_navigate(nav) {
		const to = nav.to?.url
		if (!to) return

		const dest = redirects.get(to.pathname)
		if (!dest) return

		nav.cancel()
		if (/^https?:\/\//.test(dest)) {
			location.href = dest
			return
		}
		// Don't await; navgo guarantees safe fire-and-forget.
		router.goto(dest, { replace: true })
	},
	after_navigate,
	// Ensure anchor scrolling happens after Svelte flushes layout/DOM updates.
	tick,
})

router.init()

mount(App, {
	target: document.getElementById('app'),
	props,
})
