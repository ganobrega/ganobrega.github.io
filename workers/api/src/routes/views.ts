import { isPagePath, isPostPath } from '@ganobrega/shared';
import { Hono } from 'hono';
import type { Env } from '../env';
import { requireSiteOrigin } from '../middleware/origin';
import { createViewsService } from '../services/views.service';
import { visitorFrom } from '../services/visitor.service';

const views = new Hono<Env>();

views.post('/hit', requireSiteOrigin, async (c) => {
  const body = await c.req.json<{ path?: unknown; source?: unknown }>().catch(() => ({ path: undefined, source: undefined }));
  const path = typeof body.path === 'string' ? body.path : '';
  if (!isPagePath(path)) return c.json({ error: 'path' }, 400);
  return c.json(await createViewsService(c.var.db).hit(path, visitorFrom(c.req.raw), body.source));
});

views.get('/', async (c) => {
  const paths = (c.req.query('paths') ?? '').split(',').filter(isPostPath);
  c.header('Cache-Control', 'public, max-age=60');
  return c.json(await createViewsService(c.var.db).counts(paths));
});

export default views;
