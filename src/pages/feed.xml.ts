import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { postUrl } from '../lib/blog';

// Feed RSS com todos os posts publicados (todos os idiomas), do mais novo para o mais antigo.
export async function GET(context: APIContext) {
  const posts = (await getCollection('blog'))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());

  return rss({
    title: 'Gabriel Nobrega · Artigos',
    description: 'Front-end, e-commerce e ferramentas para quem desenvolve.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: postUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>pt-br</language>',
  });
}
