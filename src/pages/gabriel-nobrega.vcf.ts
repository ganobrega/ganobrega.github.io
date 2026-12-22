import type { APIRoute } from 'astro';
import { vcard } from '../lib/contact';

/** Botão "Salvar contato" do cartão de visitas, em /share/. */
export const GET: APIRoute = () => new Response(vcard, { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
