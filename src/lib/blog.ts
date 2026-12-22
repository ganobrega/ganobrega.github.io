import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';

/** Rascunho: marcado com `draft: true` ou guardado em drafts/, mesmo sem a marca. */
export function isDraft(post: CollectionEntry<'blog'>) {
  return post.data.draft || post.id.startsWith('drafts/');
}

/**
 * Todos os artigos que o site deve mostrar. No build, só os publicados. No `pnpm dev`, também os
 * rascunhos; se um deles tiver o mesmo endereço de um publicado, vale o publicado.
 */
export async function getPosts() {
  const posts = await getCollection('blog');
  const published = posts.filter((post) => !isDraft(post));
  if (!import.meta.env.DEV) return published;
  const urls = new Set(published.map(postUrl));
  return [...published, ...posts.filter((post) => isDraft(post) && !urls.has(postUrl(post)))];
}

export function postSlug(post: CollectionEntry<'blog'>) {
  return post.id.replace(/^.*\//, '').replace(/\.(md|mdx)$/, '');
}

export function postUrl(post: CollectionEntry<'blog'>) {
  return `/${post.data.locale}/blog/${postSlug(post)}/`;
}

export function postsForLocale(posts: CollectionEntry<'blog'>[], locale: Locale) {
  return posts
    .filter((post) => post.data.locale === locale)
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
export const CATEGORY_LABELS = {
  case: { 'pt-br': 'Case', en: 'Case study', es: 'Caso' },
  tutorial: { 'pt-br': 'Tutorial', en: 'Tutorial', es: 'Tutorial' },
  dica: { 'pt-br': 'Dica', en: 'Tip', es: 'Consejo' },
  analise: { 'pt-br': 'Análise', en: 'Analysis', es: 'Análisis' },
  ferramenta: { 'pt-br': 'Ferramenta', en: 'Tool', es: 'Herramienta' },
  opiniao: { 'pt-br': 'Opinião', en: 'Opinion', es: 'Opinión' },
  politica: { 'pt-br': 'Política', en: 'Politics', es: 'Política' },
  pessoal: { 'pt-br': 'Pessoal', en: 'Personal', es: 'Personal' },
} satisfies Record<string, Record<Locale, string>>;

export function postCategory(post: CollectionEntry<'blog'>) {
  return post.data.case ? 'case' : post.data.category;
}

export function tagSlug(tag: string) {
  return tag.toLowerCase().replace(/\s+/g, '-');
}

export function postBadge(post: CollectionEntry<'blog'>, locale: Locale) {
  const key = postCategory(post);
  return key ? { label: CATEGORY_LABELS[key][locale], isCase: key === 'case' } : undefined;
}

export const DRAFT_LABEL = { 'pt-br': 'Rascunho', en: 'Draft', es: 'Borrador' } satisfies Record<Locale, string>;

export const REVIEWED_LABEL = { 'pt-br': 'Revisado', en: 'Reviewed', es: 'Revisado' } satisfies Record<Locale, string>;

export const OUTDATED_LABEL = { 'pt-br': 'Desatualizado', en: 'Outdated', es: 'Desactualizado' } satisfies Record<Locale, string>;
