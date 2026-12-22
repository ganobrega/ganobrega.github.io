import type { APIRoute } from 'astro';
import { renderOg } from '../../lib/og';

/** Imagem de compartilhamento das páginas que não são artigos. */
export const GET: APIRoute = async ({ url }) =>
  new Response(new Uint8Array(await renderOg({ title: 'Gabriel Nobrega', requestUrl: url })), { headers: { 'Content-Type': 'image/png' } });
