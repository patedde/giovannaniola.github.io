import type { services } from '../../lib/localized-pages.mjs';

export type ServiceKey = keyof typeof services;

export interface ServiceContent {
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  professional: string;
  faq: [question: string, answer: string][];
  related: [ServiceKey, ServiceKey];
}
