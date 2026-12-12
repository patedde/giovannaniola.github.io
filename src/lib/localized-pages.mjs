const pageSlugs = new Set(['', 'about/', 'cbt/', 'faq/', 'privacy/']);

export function localizedPaths(pathname) {
  const match = pathname.match(/^\/(it|en)(?:\/(.*))?$/);
  if (!match) return null;

  const slug = match[2] ? match[2].replace(/\/?$/, '/') : '';
  if (!pageSlugs.has(slug)) return null;

  return { it: `/it/${slug}`, en: `/en/${slug}` };
}

export function languageAlternates(paths, site) {
  return [
    { lang: 'it', url: new URL(paths.it, site).href },
    { lang: 'en', url: new URL(paths.en, site).href },
    { lang: 'x-default', url: new URL(paths.it, site).href },
  ];
}
