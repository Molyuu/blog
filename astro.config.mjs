// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://blog.molyuu.com',
	integrations: [sitemap()],
	markdown: { syntaxHighlight: false },
});
