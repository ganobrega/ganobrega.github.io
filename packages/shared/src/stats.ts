/** Páginas que contam visita: as dos três idiomas e /share/. */
export const PAGE_PATH = /^\/(?:share\/|(?:pt-br|en|es)\/(?:[a-z0-9-]+\/){0,2})$/;

export function isPagePath(path: string): boolean {
  return path.length <= 200 && PAGE_PATH.test(path);
}

/** O que é somado por dia. `visitor` é o total de pessoas; os outros, a divisão delas ou das páginas. */
export const STAT_KINDS = ['visitor', 'page', 'source', 'country', 'device'] as const;
export type StatKind = (typeof STAT_KINDS)[number];

export type StatRow = { value: string; count: number };

export type StatsResponse = {
  days: number;
  visitors: { day: string; count: number }[];
  pages: StatRow[];
  sources: StatRow[];
  countries: StatRow[];
  devices: StatRow[];
};
