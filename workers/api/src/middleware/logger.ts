import type { Context } from 'hono';
import type { Env } from '../env';
import { createPostHogLogger } from '../lib/posthog-logs';

export function requestLogger(c: Context<Env>) {
  const { hostname } = new URL(c.req.url);
  return createPostHogLogger(
    c.env,
    (promise) => {
      // Nos testes o fetch é chamado sem ExecutionContext, e `c.executionCtx` lança erro.
      try {
        c.executionCtx.waitUntil(promise);
      } catch {}
    },
    { isLocal: hostname === 'localhost' || hostname === '127.0.0.1' },
  );
}
