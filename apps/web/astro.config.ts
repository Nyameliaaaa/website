// @ts-check

import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import { satteriAutolinkHeadings } from 'satteri-autolink-headings';
import expressiveCode from 'satteri-expressive-code';
import { satteriSlug } from 'satteri-slug';


// https://astro.build/config
export default defineConfig({
	site: 'https://nyamelia.is-immensely.gay',
	integrations: [icon(), vue(), mdx()],

	markdown: {
		processor: satteri({
			hastPlugins: [
				satteriSlug(),
				satteriAutolinkHeadings({
					behavior: 'append',
					content: {
						type: 'text',
						value: '#',
					},
				}),
				expressiveCode({
					themes: ['catppuccin-macchiato', 'catppuccin-latte'],
					frames: {
						showCopyToClipboardButton: true,
						removeCommentsWhenCopyingTerminalFrames: true,
					},
					styleOverrides: {
						frames: {
							editorActiveTabBorderColor: '#f5bde6',
							editorActiveTabForeground: '#f5bde6',

							tooltipSuccessBackground: '#a6da95',
							tooltipSuccessForeground: '#181926',
						},
					},
				}),
			],
		}),
		shikiConfig: {
			theme: 'catppuccin-macchiato',
		},
	},

	vite: {
		plugins: [tailwindcss()],
		server: {
			allowedHosts: true,
		},
	},
});
