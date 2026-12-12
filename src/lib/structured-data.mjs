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
