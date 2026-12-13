import { practicePaths } from './localized-pages.mjs';
import { practice } from './practice.mjs';

export function practiceStructuredData(site) {
  const home = new URL('/it/', site).href;
  const url = new URL(practicePaths.it, site).href;
  const website = `${home}#website`;
  const person = `${home}#giovanna-niola`;
  const business = `${home}#practice`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': website,
        url: home,
        name: practice.name,
        inLanguage: ['it', 'en'],
        about: { '@id': business },
        publisher: { '@id': person },
      },
      {
        '@type': 'Person',
        '@id': person,
        name: practice.name,
        jobTitle: [
          { '@value': 'Psicoterapeuta', '@language': 'it' },
          { '@value': 'Psychotherapist', '@language': 'en' },
        ],
        url: new URL('/it/about/', site).href,
        image: new URL('/images/about.jpg', site).href,
        worksFor: { '@id': business },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'BABCP accreditation',
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': business,
        name: practice.name,
        url,
        address: {
          '@type': 'PostalAddress',
          streetAddress: practice.streetAddress,
          postalCode: practice.postalCode,
          addressLocality: practice.town,
          addressRegion: practice.region,
          addressCountry: practice.country,
        },
        telephone: practice.telephone.replaceAll(' ', ''),
        email: practice.email,
      },
      {
        '@type': 'Service',
        '@id': `${url}#in-person-therapy`,
        url,
        name: [
          { '@value': 'Psicoterapia individuale in presenza', '@language': 'it' },
          { '@value': 'Individual in-person psychotherapy', '@language': 'en' },
        ],
        provider: { '@id': business },
        availableChannel: {
          '@type': 'ServiceChannel',
          availableLanguage: ['it', 'en'],
          serviceLocation: { '@id': business },
        },
      },
    ],
  };
}

export function breadcrumbStructuredData(site, { lang, url, homeLabel, pageLabel }) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeLabel, item: new URL(`/${lang}/`, site).href },
      { '@type': 'ListItem', position: 2, name: pageLabel, item: url },
    ],
  };
}

export function serviceStructuredData(site, { lang, url, name, description, homeLabel, serviceLabel, online }) {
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
        ...(online && {
          areaServed: { '@type': 'Country', name: 'Italy' },
          availableChannel: {
            '@type': 'ServiceChannel',
            availableLanguage: ['it', 'en'],
          },
        }),
      },
      breadcrumbStructuredData(site, { lang, url, homeLabel, pageLabel: serviceLabel }),
    ],
  };
}
