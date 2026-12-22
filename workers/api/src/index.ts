import { Hono } from 'hono';
import { createDb } from './db/client';
import type { Bindings, Env } from './env';
import { withDb } from './middleware/db';
import { corsForSite } from './middleware/origin';
import views from './routes/views';
import { createVisitorService } from './services/visitor.service';

const app = new Hono<Env>();

app.use('*', corsForSite);
app.use('*', withDb);

app.route('/views', views);

app.notFound((c) => c.json({ error: 'not found' }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: 'internal' }, 500);
});

export default {
  fetch: app.fetch,
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(createVisitorService(createDb(env.DB)).cleanup());
  },
} satisfies ExportedHandler<Bindings>;
