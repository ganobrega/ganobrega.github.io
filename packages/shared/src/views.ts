export const LOCALES = ['pt-br', 'en', 'es'] as const;

export const POST_PATH = /^\/(pt-br|en|es)\/blog\/[a-z0-9-]+\/$/;

export const MAX_VIEW_PATHS = 50;

/** `source`: a campanha (utm_source) ou o domínio de onde a pessoa veio. */
export type HitRequest = { path: string; source?: string };

export type HitResponse = { path: string; count: number | null; counted: boolean };

export type ViewsResponse = Record<string, number>;

export function isPostPath(path: string): boolean {
  return POST_PATH.test(path);
}
