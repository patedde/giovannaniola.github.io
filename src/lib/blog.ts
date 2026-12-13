import { getCollection, type CollectionEntry } from 'astro:content';
import { blogPaths } from './localized-pages.mjs';

export { blogPaths };

export type Article = CollectionEntry<'blog'>;
export type Lang = Article['data']['lang'];

export const blogTitles = { it: 'Psicologia e benessere', en: 'Mental health and wellbeing' };

export function articlePath({ data }: Article) {
  return `${blogPaths[data.lang]}${data.slug}/`;
}

export async function getArticles() {
  const articles = await getCollection('blog');
  const slugs = new Set<string>();
  const translations = new Map<string, Article>();

  for (const article of articles) {
    const { data } = article;
    if (article.id.split('/')[0] !== data.lang) throw new Error(`${article.id}: folder and article language must match.`);
    const url = articlePath(article);
    if (slugs.has(url)) throw new Error(`Duplicate blog route: ${url}`);
    slugs.add(url);
    if (!data.translationKey) continue;

    const other = translations.get(data.translationKey);
    if (other && (other.data.lang === data.lang || other.data.category !== data.category)) {
      throw new Error(`${article.id}: translations must have different languages and the same category.`);
    }
    translations.set(data.translationKey, article);
  }

  return articles.sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt) || a.id.localeCompare(b.id));
}

export async function publishedArticles(lang?: Lang) {
  return (await getArticles()).filter(({ data }) => !data.draft && (!lang || data.lang === lang));
}

export async function articleRoutes(lang: Lang) {
  const articles = await getArticles();
  return articles.filter(({ data }) => data.lang === lang && (!data.draft || import.meta.env.BLOG_DRAFT_PREVIEW === true))
    .map((article) => ({ params: { slug: article.data.slug }, props: { article } }));
}

export function readingTime(article: Article) {
  const words = (article.body ?? '').replace(/<!--[^]*?-->|!\[[^\]]*\]\([^)]*\)|https?:\/\/[^\s)]+/g, '')
    .match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / 220));
}

export function articleDate(date: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
    dateStyle: 'long', timeZone: 'UTC',
  }).format(new Date(date));
}
