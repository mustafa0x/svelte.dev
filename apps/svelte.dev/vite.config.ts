import { svelte } from '@sveltejs/vite-plugin-svelte';
import type { PluginOption, UserConfig } from 'vite';
import { browserslistToTargets } from 'lightningcss';
import browserslist from 'browserslist';

const plugins: PluginOption[] = [
	svelte() as PluginOption
];

const config: UserConfig = {
	appType: 'spa',
	plugins,
	publicDir: 'static',
	css: {
		transformer: 'lightningcss',
		lightningcss: {
			targets: browserslistToTargets(browserslist(['>0.2%', 'not dead']))
		}
	},
	build: {
		cssMinify: 'lightningcss',
	},
	worker: {
		format: 'es'
	}
};

export default config;
