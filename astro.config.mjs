// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://agmmtoo.pages.dev',
	integrations: [
		mdx(),
		// Tag pages are marked noindex, so keep them out of the sitemap too.
		sitemap({ filter: (page) => !page.includes('/writing/tags/') }),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-inter',
			weights: [400, 500, 700],
			fallbacks: ['sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Montserrat',
			cssVariable: '--font-montserrat',
			weights: [400, 500, 700],
			fallbacks: ['sans-serif'],
		},
	],
	markdown: {
		shikiConfig: {
			theme: 'dracula',
			wrap: true,
		},
	},
});
