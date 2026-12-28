import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import astroExpressiveCode, { pluginFramesTexts } from 'astro-expressive-code';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import autolinkHeadings from 'rehype-autolink-headings';
import slug from 'rehype-slug';
import autoImport from 'astro-auto-import';

pluginFramesTexts.addLocale('en', {
	terminalWindowFallbackTitle: 'terminal window',
	copyButtonTooltip: 'copy to clipboard',
	copyButtonCopied: 'copied!',
});

// https://astro.build/config
export default defineConfig({
	site: 'https://nyamelia.is-immensely.gay',

	integrations: [
		icon(),
		vue(),
		astroExpressiveCode({
			themes: ['catppuccin-macchiato', 'catppuccin-latte'],
			frames: {
				showCopyToClipboardButton: true,
				removeCommentsWhenCopyingTerminalFrames: true,
			},
			styleOverrides: {
				frames: {
					editorActiveTabBorderColor: '#f5bde6',
					editorActiveTabForeground: '#f5bde6',
					editorActiveTabIndicatorTopColor: '#f5bde6',

					tooltipSuccessBackground: '#a6da95',
					tooltipSuccessForeground: '#181926',
				},
				borderColor: '#181926',
			},
		}),
		autoImport({ imports: ['./src/components/prose/Accordion.astro'] }),
		mdx(),
	],

	markdown: {
		processor: unified({
			remarkRehype: {
				footnoteBackContent: '↩',
				footnoteBackLabel: (referenceIndex: number, rereferenceIndex: number) =>
					`back to reference ${referenceIndex + 1}${rereferenceIndex > 1 ? '-' + rereferenceIndex : ''}`,
				footnoteLabel: 'footnotes',
			},
			rehypePlugins: [
				slug,
				[
					autolinkHeadings,
					{
						behavior: 'append',
						content: {
							type: 'text',
							value: '#',
						},
						properties: { ariaLabel: 'link to this section' },
					},
				],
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
