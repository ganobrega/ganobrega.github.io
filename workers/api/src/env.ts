import type { Db } from './db/client';

export type Bindings = {
  DB: D1Database;
  ALLOWED_ORIGINS: string;
  ADMIN_TOKEN?: string;
  POSTHOG_PROJECT_TOKEN?: string;
  POSTHOG_HOST?: string;
};

export type Variables = {
  db: Db;
};

export type Env = {
  Bindings: Bindings;
  Variables: Variables;
};

export function allowedOrigins(env: Bindings): string[] {
  return (env.ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
}
