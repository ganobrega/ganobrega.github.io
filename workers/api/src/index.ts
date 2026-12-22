import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { createDb } from './db/client';
import type { Bindings, Env } from './env';
import { withDb } from './middleware/db';
import { corsForSite } from './middleware/origin';
import contact from './routes/contact';
import stats from './routes/stats';
import views from './routes/views';
import { createVisitorService } from './services/visitor.service';

const app = new Hono<Env>();

app.use('*', corsForSite);
app.use('*', withDb);

app.route('/views', views);
app.route('/stats', stats);
app.route('/contact', contact);

app.notFound((c) => c.json({ error: 'not found' }, 404));
app.onError((err, c) => {
  if (err instanceof HTTPException) return c.json({ error: err.status === 401 ? 'unauthorized' : 'error' }, err.status);
  console.error(err);
  return c.json({ error: 'internal' }, 500);
});

export default {
  fetch: app.fetch,
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(createVisitorService(createDb(env.DB)).cleanup());
  },
} satisfies ExportedHandler<Bindings>;
