// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
	modules: ['@vee-validate/nuxt', '@nuxt/devtools', 'nitro-cloudflare-dev', 'nuxt-auth-utils'],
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
});
