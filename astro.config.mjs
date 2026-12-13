// @ts-check
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { blogPaths, languageAlternates, localizedPaths } from './src/lib/localized-pages.mjs';

export default defineConfig({
  site: 'https://www.niolaterapia.com',
  output: 'static',
  compressHTML: true,
  integrations: [
    {
      name: 'local-blog-draft-preview',
      hooks: {
        'astro:config:setup': ({ command, updateConfig }) => {
          updateConfig({ vite: { define: { 'import.meta.env.BLOG_DRAFT_PREVIEW': JSON.stringify(command === 'dev') } } });
        },
      },
    },
    blogAwareSitemap(),
  ],
});

function blogAwareSitemap() {
  const indexPaths = Object.values(blogPaths);
  /** @type {Set<string>} */
  const indexableBlogs = new Set();
  const integration = sitemap({
    serialize(item) {
      const url = new URL(item.url);
      const paths = localizedPaths(url.pathname);
      if (indexPaths.includes(url.pathname)) {
        if (!indexableBlogs.has(url.pathname)) return undefined;
        if (indexableBlogs.size === 1) return item;
      }

      // Collection-backed article alternates are emitted in HTML.
      if (!paths) return /^\/(it|en)\/blog\/[a-z0-9-]+\/$/.test(url.pathname) ? item : undefined;
      return { ...item, links: languageAlternates(paths, url) };
    },
  });
  const writeSitemap = integration.hooks['astro:build:done'];
  integration.hooks['astro:build:done'] = async (options) => {
    indexableBlogs.clear();
    // Read the rendered directives so the sitemap follows the same publication state as the pages.
    for (const path of indexPaths) {
      const html = await readFile(new URL(`.${path}index.html`, options.dir), 'utf8');
      if (!html.includes('<meta name="robots" content="noindex"')) indexableBlogs.add(path);
    }
    await writeSitemap?.(options);
  };
  return integration;
}
