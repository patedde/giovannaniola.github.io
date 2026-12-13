export const services = {
  adhd: {
    it: { slug: 'adhd', label: 'ADHD e neurodivergenza' },
    en: { slug: 'adhd', label: 'ADHD and neurodivergence' },
  },
  schema: {
    it: { slug: 'schema-therapy', label: 'Schema Therapy' },
    en: { slug: 'schema-therapy', label: 'Schema Therapy' },
  },
  anxiety: {
    it: { slug: 'ansia', label: 'Psicoterapia per l’ansia' },
    en: { slug: 'anxiety', label: 'Therapy for anxiety' },
  },
  online: {
    it: { slug: 'psicoterapia-online', label: 'Psicoterapia online' },
    en: { slug: 'online-therapy', label: 'Online therapy' },
  },
};

const pageSlugs = new Set(['', 'about/', 'cbt/', 'faq/', 'privacy/']);

export function servicePath(lang, service) {
  return `/${lang}/${services[service][lang].slug}/`;
}

export function localizedPaths(pathname) {
  const match = pathname.match(/^\/(it|en)(?:\/(.*))?$/);
  if (!match) return null;

  const [, lang, segment] = match;
  const slug = segment ? segment.replace(/\/?$/, '/') : '';
  if (pageSlugs.has(slug)) return { it: `/it/${slug}`, en: `/en/${slug}` };

  const service = Object.keys(services).find((key) => servicePath(lang, key) === `/${lang}/${slug}`);
  return service ? { it: servicePath('it', service), en: servicePath('en', service) } : null;
}

export function languageAlternates(paths, site) {
  return [
    { lang: 'it', url: new URL(paths.it, site).href },
    { lang: 'en', url: new URL(paths.en, site).href },
    { lang: 'x-default', url: new URL(paths.it, site).href },
  ];
}
