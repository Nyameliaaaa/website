// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
	modules: ['@vee-validate/nuxt', '@nuxt/devtools', 'nitro-cloudflare-dev', 'nuxt-auth-utils', '@nuxt/fonts', '@nuxt/icon/module'],
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	css: ['~/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()],
	},
	nitro: {
		preset: 'cloudflare_module',
		cloudflareDev: {
			persistDir: '../api/.wrangler/state/v3',
		},
	},
	fonts: {
		families: [
			{
				name: 'IBM Plex Mono',
				provider: 'bunny',
				weights: [100, 200, 300, 400, 500, 600, 700],
				styles: ['normal', 'italic'],
			},
			{
				name: 'IBM Plex Sans',
				provider: 'bunny',
				weights: [100, 200, 300, 400, 500, 600, 700],
				styles: ['normal', 'italic'],
			},
			{
				name: 'JetBrains Mono',
				provider: 'bunny',
				weights: [100, 200, 300, 400, 500, 600, 700, 800],
				styles: ['normal', 'italic'],
			},
		],
	},
	app: {
		head: {
			link: [{ rel: 'icon', href: '/favicon.png' }],
			title: 'amelia winters | admin',
		},
	},
});
