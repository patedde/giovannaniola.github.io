import type { services } from '../../lib/localized-pages.mjs';

export type ServiceKey = keyof typeof services;
type Entry = [heading: string, text: string];
type Prose = { heading: string; paragraphs: string[] };
type Cards = { heading: string; intro?: string; entries: Entry[]; note?: string };

export interface ServiceContent {
  title: string;
  description: string;
  structuredName: string;
  structuredDescription: string;
  hero: { heading: string; lead: string; intro: string; art: string };
  recognition: Cards;
  education: Prose;
  approach: Prose;
  journey: { heading: string; intro?: string; entries: Entry[] };
  coping?: Cards;
  professional: string;
  faq: [question: string, answer: string][];
  related: [ServiceKey, ServiceKey];
}
