import { cors } from 'hono/cors';
import { createMiddleware } from 'hono/factory';
import { allowedOrigins, type Env } from '../env';

export const corsForSite = createMiddleware<Env>((c, next) =>
  cors({
    origin: (origin) => (allowedOrigins(c.env).includes(origin) ? origin : null),
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
  })(c, next),
);

export const requireSiteOrigin = createMiddleware<Env>(async (c, next) => {
  if (!allowedOrigins(c.env).includes(c.req.header('Origin') ?? '')) return c.json({ error: 'origin' }, 403);
  await next();
});
