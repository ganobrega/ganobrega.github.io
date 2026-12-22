import { Hono } from 'hono';
import type { Env } from '../env';
import { requireAdmin } from '../middleware/admin';
import { createStatsService } from '../services/stats.service';

const stats = new Hono<Env>();

stats.get('/', requireAdmin, async (c) => {
  const days = Number(c.req.query('days') ?? 30);
  if (!Number.isInteger(days) || days < 1 || days > 366) return c.json({ error: 'days' }, 400);
  c.header('Cache-Control', 'no-store');
  return c.json(await createStatsService(c.var.db).report(days));
});

export default stats;
