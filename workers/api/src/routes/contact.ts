import { contactRequestSchema, type ContactResponse } from '@ganobrega/shared';
import { Hono } from 'hono';
import type { Env } from '../env';
import { requireAdmin } from '../middleware/admin';
import { requestLogger } from '../middleware/logger';
import { requireSiteOrigin } from '../middleware/origin';
import { createContactService } from '../services/contact.service';
import { visitorFrom } from '../services/visitor.service';

const contact = new Hono<Env>();

contact.post('/', requireSiteOrigin, async (c) => {
  const parsed = contactRequestSchema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success) return c.json<ContactResponse>({ ok: false, error: 'invalid' }, 400);
  const result = await createContactService(c.var.db).submit(parsed.data, visitorFrom(c.req.raw));
  requestLogger(c)[result === 'rate_limited' ? 'warn' : 'info']('contact message processed', {
    result,
    subject: parsed.data.subject,
    locale: parsed.data.locale,
  });
  if (result === 'rate_limited') return c.json<ContactResponse>({ ok: false, error: 'rate_limited' }, 429);
  return c.json<ContactResponse>({ ok: true }, 201);
});

contact.use('/messages', requireAdmin);
contact.use('/messages/*', requireAdmin);

contact.get('/messages', async (c) => {
  return c.json(await createContactService(c.var.db).list({ unread: c.req.query('unread') === '1' }));
});

contact.patch('/messages/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{ read?: unknown }>().catch(() => ({ read: undefined }));
  if (!Number.isInteger(id) || typeof body.read !== 'boolean') return c.json({ error: 'invalid' }, 400);
  const found = await createContactService(c.var.db).markRead(id, body.read);
  return found ? c.json({ ok: true }) : c.json({ error: 'not found' }, 404);
});

contact.delete('/messages/:id', async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id)) return c.json({ error: 'invalid' }, 400);
  const found = await createContactService(c.var.db).remove(id);
  return found ? c.json({ ok: true }) : c.json({ error: 'not found' }, 404);
});

export default contact;
