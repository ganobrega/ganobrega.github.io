import { localPath, type Locale } from './i18n';

/** Tipo da página em schema.org. */
export type PageType = 'WebPage' | 'ProfilePage' | 'ContactPage' | 'CollectionPage' | 'Blog';
export type Trail = { name: string; path: string }[];
export type Article = { publishedAt: Date; updatedAt?: Date; tags?: string[] };

const site = 'https://ganobrega.github.io';
const abs = (path: string) => new URL(path, site).href;
const personId = `${site}/#person`;
const websiteId = `${site}/#website`;

/** O site, com o nome que o Google mostra na busca. */
export const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: 'Gabriel Nobrega',
  alternateName: 'ganobrega',
  url: `${site}/`,
  inLanguage: ['pt-BR', 'en', 'es'],
  publisher: { '@id': personId },
};

const person = (locale: Locale) => ({
  '@type': 'Person',
  '@id': personId,
  name: 'Gabriel Nobrega de Azevedo',
  alternateName: 'Gabriel Nobrega',
  url: abs(localPath(locale, 'about')),
  image: abs('/images/gabriel.jpg'),
  jobTitle: 'Senior Full Stack Developer',
  address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressCountry: 'BR' },
  worksFor: { '@type': 'Organization', name: 'Nobrega.Tech', url: 'https://nobrega.tech' },
  sameAs: ['https://github.com/ganobrega', 'https://www.linkedin.com/in/gabriel-nobrega/', 'https://medium.com/@ganobrega', 'https://x.com/ganobr'],
});

type Page = { locale: Locale; url: string; title: string; description: string; image: string; type: PageType; trail: Trail; article?: Article };

/** Dados estruturados (JSON-LD) da página: site, autor, página, trilha e, nos artigos, o BlogPosting. */
export function pageSchema({ locale, url, title, description, image, type, trail, article }: Page) {
  const inLanguage = locale === 'pt-br' ? 'pt-BR' : locale;
  return { '@context': 'https://schema.org', '@graph': [
    website,
    person(locale),
    {
      '@type': type, '@id': `${url}#page`, url, name: title, description, inLanguage,
      isPartOf: { '@id': websiteId },
      ...(type === 'ProfilePage' && { mainEntity: { '@id': personId } }),
      ...(type === 'Blog' && { author: { '@id': personId } }),
      ...(trail.length > 1 && { breadcrumb: { '@id': `${url}#trail` } }),
    },
    ...(trail.length > 1 ? [{
      '@type': 'BreadcrumbList', '@id': `${url}#trail`,
      itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.name, item: abs(step.path) })),
    }] : []),
    ...(article ? [{
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: title, description, image: [image], inLanguage,
      datePublished: article.publishedAt.toISOString(),
      ...(article.updatedAt && { dateModified: article.updatedAt.toISOString() }),
      ...(article.tags?.length && { keywords: article.tags }),
      author: { '@type': 'Person', '@id': personId, name: 'Gabriel Nobrega de Azevedo', url: abs(localPath(locale, 'about')) },
      publisher: { '@id': personId },
      mainEntityOfPage: { '@id': `${url}#page` },
    }] : []),
  ] };
}

/** JSON pronto para ir dentro de <script>: um "<" no texto não fecha a tag. */
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
