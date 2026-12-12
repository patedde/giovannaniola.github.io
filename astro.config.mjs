// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { languageAlternates, localizedPaths } from './src/lib/localized-pages.mjs';

export default defineConfig({
  site: 'https://www.niolaterapia.com',
  output: 'static',
  compressHTML: true,
  integrations: [
    sitemap({
      serialize(item) {
        const url = new URL(item.url);
        const paths = localizedPaths(url.pathname);
        if (!paths) return undefined;

        return { ...item, links: languageAlternates(paths, url) };
      },
    }),
  ],
});
