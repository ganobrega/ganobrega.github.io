import type { CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';

export function postSlug(post: CollectionEntry<'blog'>) {
  return post.id.replace(/^.*\//, '').replace(/\.(md|mdx)$/, '');
}

export function postUrl(post: CollectionEntry<'blog'>) {
  return `/${post.data.locale}/posts/${postSlug(post)}/`;
}

export function postsForLocale(posts: CollectionEntry<'blog'>[], locale: Locale) {
  return posts
    .filter((post) => post.data.locale === locale && !post.data.draft)
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export function readingMinutes(body = '') {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 210));
}

/** Posts do idioma; se ainda não houver nenhum, usa os de pt-br (fallback = true). */
export function postsOrFallback(posts: CollectionEntry<'blog'>[], locale: Locale) {
  const own = postsForLocale(posts, locale);
  return own.length || locale === 'pt-br' ? { list: own, fallback: false } : { list: postsForLocale(posts, 'pt-br'), fallback: true };
}

/** Selos de categoria dos posts. Cases (campo `case`) sempre mostram o selo "Case". */
const CATEGORY_LABELS = {
  case: { 'pt-br': 'Case', en: 'Case study', es: 'Caso' },
  tutorial: { 'pt-br': 'Tutorial', en: 'Tutorial', es: 'Tutorial' },
  dica: { 'pt-br': 'Dica', en: 'Tip', es: 'Consejo' },
  analise: { 'pt-br': 'Análise', en: 'Analysis', es: 'Análisis' },
  ferramenta: { 'pt-br': 'Ferramenta', en: 'Tool', es: 'Herramienta' },
  opiniao: { 'pt-br': 'Opinião', en: 'Opinion', es: 'Opinión' },
} satisfies Record<string, Record<Locale, string>>;

export function postBadge(post: CollectionEntry<'blog'>, locale: Locale) {
  const key = post.data.case ? 'case' : post.data.category;
  return key ? { label: CATEGORY_LABELS[key][locale], isCase: key === 'case' } : undefined;
}

export const OUTDATED_LABEL = { 'pt-br': 'Desatualizado', en: 'Outdated', es: 'Desactualizado' } satisfies Record<Locale, string>;
