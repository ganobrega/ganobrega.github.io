import type { HitRequest, ViewsResponse } from '@ganobrega/shared';

const api = import.meta.env.PUBLIC_API_URL?.replace(/\/$/, '');

/** Soma uma leitura do artigo. Só no site publicado; a API ignora robôs e repetições no dia. */
export function countRead(path: string) {
  if (!api || !import.meta.env.PROD) return;
  const body: HitRequest = { path };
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
