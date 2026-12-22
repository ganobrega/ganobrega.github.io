import type { MiddlewareHandler } from 'hono';
import { bearerAuth } from 'hono/bearer-auth';
import { createMiddleware } from 'hono/factory';
import type { Env } from '../env';

export const requireAdmin = createMiddleware<Env>(async (c, next) => {
  if (!c.env.ADMIN_TOKEN) return c.json({ error: 'admin disabled' }, 503);
  const auth = bearerAuth({ token: c.env.ADMIN_TOKEN }) as unknown as MiddlewareHandler<Env>;
  return auth(c, next);
});
