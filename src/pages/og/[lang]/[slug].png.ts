import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { getPosts, postBadge, postSlug } from '../../../lib/blog';
import { renderOg } from '../../../lib/og';

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({ params: { lang: post.data.locale, slug: postSlug(post) }, props: { post } }));
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props: { post }, url }) => {
  const png = await renderOg({ title: post.data.title, label: postBadge(post, post.data.locale)?.label, art: post.data.translationKey, requestUrl: url });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
