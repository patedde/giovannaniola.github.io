import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './lib/blog-categories.mjs';
import { services } from './lib/localized-pages.mjs';

const identifier = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date();
const text = z.string().trim().min(1);

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '{it,en}/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) => z.object({
    title: text,
    description: text,
    lang: z.enum(['it', 'en']),
    slug: identifier,
    translationKey: identifier.optional(),
    publishedAt: date,
    updatedAt: date.optional(),
    category: z.enum(Object.keys(categories)),
    tags: z.array(identifier).optional(),
    image: image().optional(),
    imageAlt: text.optional(),
    draft: z.boolean(),
    relatedService: z.enum(Object.keys(services)).optional(),
  }).superRefine((entry, context) => {
    if (Boolean(entry.image) !== Boolean(entry.imageAlt)) {
      context.addIssue({ code: 'custom', path: ['imageAlt'], message: 'A cover requires localised alt text, and vice versa.' });
    }
    if (entry.updatedAt && entry.updatedAt < entry.publishedAt) {
      context.addIssue({ code: 'custom', path: ['updatedAt'], message: 'The update cannot precede publication.' });
    }
    if (!entry.draft && [entry.publishedAt, entry.updatedAt].some((value) => value && value > new Date().toISOString().slice(0, 10))) {
      context.addIssue({ code: 'custom', path: ['publishedAt'], message: 'Future publication or update dates require draft mode. Publishing is manual.' });
    }
  }),
});

export const collections = { blog };
