import { isPostPath, MAX_VIEW_PATHS, type HitResponse, type ViewsResponse } from '@ganobrega/shared';
import { eq, inArray, sql } from 'drizzle-orm';
import type { Db } from '../db/client';
import { views } from '../db/schema';
import { createStatsService } from './stats.service';
import { createVisitorService, type Visitor } from './visitor.service';

export function createViewsService(db: Db) {
  const visitors = createVisitorService(db);
  const stats = createStatsService(db);

  async function countOf(path: string): Promise<number> {
    const row = await db.select({ count: views.count }).from(views).where(eq(views.path, path)).get();
    return row?.count ?? 0;
  }

  async function increment(path: string): Promise<number> {
    const row = await db
      .insert(views)
      .values({ path, count: 1 })
      .onConflictDoUpdate({ target: views.path, set: { count: sql`${views.count} + 1` } })
      .returning({ count: views.count })
      .get();
    return row!.count;
  }

  return {
    /** Soma a visita nos totais do site. Só os artigos têm a contagem pública de leituras. */
    async hit(path: string, visitor: Visitor, source?: unknown): Promise<HitResponse> {
      if (visitors.isBot(visitor)) return { path, count: null, counted: false };
      if (!(await visitors.isNewVisit(visitor, path))) return { path, count: isPostPath(path) ? await countOf(path) : null, counted: false };
      await stats.record(path, visitor, source);
      return { path, count: isPostPath(path) ? await increment(path) : null, counted: true };
    },

    async counts(paths: string[]): Promise<ViewsResponse> {
      const list = paths.slice(0, MAX_VIEW_PATHS);
      if (list.length === 0) return {};
      const rows = await db.select().from(views).where(inArray(views.path, list)).all();
      const result: ViewsResponse = Object.fromEntries(list.map((p) => [p, 0]));
      for (const r of rows) result[r.path] = r.count;
      return result;
    },
  };
}

export type ViewsService = ReturnType<typeof createViewsService>;
