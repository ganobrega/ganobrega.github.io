import type { APIRoute } from 'astro';
import { renderSVG } from 'uqr';
import { vcard } from '../lib/contact';

/** QR code do cartão de visitas, em /share/. A borda de 4 módulos é a margem que os leitores pedem. */
export const GET: APIRoute = () => new Response(renderSVG(vcard, { ecc: 'M', border: 4 }), { headers: { 'Content-Type': 'image/svg+xml' } });
