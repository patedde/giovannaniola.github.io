export function practiceStructuredData(site) {
  const home = new URL('/it/', site).href;
  const website = `${home}#website`;
  const person = `${home}#giovanna-niola`;
  const practice = `${home}#practice`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': website,
        url: home,
        name: 'Giovanna Niola',
        inLanguage: ['it', 'en'],
        about: { '@id': practice },
        publisher: { '@id': person },
      },
      {
        '@type': 'Person',
        '@id': person,
        name: 'Giovanna Niola',
        jobTitle: [
          { '@value': 'Psicoterapeuta', '@language': 'it' },
          { '@value': 'Psychotherapist', '@language': 'en' },
        ],
        url: new URL('/it/about/', site).href,
      },
      {
        '@type': 'LocalBusiness',
        '@id': practice,
        name: 'Giovanna Niola',
        url: home,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nulvi',
          addressRegion: 'Sardegna',
          addressCountry: 'IT',
        },
        telephone: '+393518635200',
      },
    ],
  };
}

export function serviceStructuredData(site, { lang, url, name, description, homeLabel, serviceLabel }) {
  const home = new URL(`/${lang}/`, site).href;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        url,
        name,
        description,
        provider: { '@id': new URL('/it/#practice', site).href },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeLabel, item: home },
          { '@type': 'ListItem', position: 2, name: serviceLabel, item: url },
        ],
      },
    ],
  };
}
