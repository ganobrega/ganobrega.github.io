import { createMiddleware } from 'hono/factory';
import { createDb } from '../db/client';
import type { Env } from '../env';

export const withDb = createMiddleware<Env>(async (c, next) => {
  c.set('db', createDb(c.env.DB));
  await next();
});
