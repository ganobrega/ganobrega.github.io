import type { HitRequest, ViewsResponse } from '@ganobrega/shared';

const api = import.meta.env.PUBLIC_API_URL?.replace(/\/$/, '');

/** De onde a pessoa veio: a campanha do endereço (?utm_source=…) ou o domínio do site anterior. */
function visitSource(): string {
  const campaign = new URLSearchParams(location.search).get('utm_source');
  if (campaign) return campaign;
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === location.hostname ? '' : hostname;
  } catch {
    return '';
  }
}

/** Conta a visita à página. Só no site publicado; a API ignora robôs e repetições no dia. */
export function countVisit() {
  if (!api || !import.meta.env.PROD) return;
  const body: HitRequest = { path: location.pathname, source: visitSource() };
  void fetch(`${api}/views/hit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(() => {});
}

/** Leituras por artigo. Sem API configurada, ou se ela falhar, volta vazio. */
export async function readCounts(paths: string[]): Promise<ViewsResponse> {
  if (!api) return {};
  try {
    const response = await fetch(`${api}/views?paths=${encodeURIComponent(paths.join(','))}`, { signal: AbortSignal.timeout(3000) });
    return response.ok ? await response.json() : {};
  } catch {
    return {};
  }
}
