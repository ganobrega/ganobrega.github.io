import type { StatKind, StatsResponse } from '@ganobrega/shared';
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import type { Db } from '../db/client';
import { dailyStats } from '../db/schema';
import { createVisitorService, today, type Visitor } from './visitor.service';

const TOP = 50;

/** Origem da visita: nome de campanha ou domínio. O que fugir do formato vira "other", para não gravar texto livre. */
export function cleanSource(source: unknown): string {
  if (typeof source !== 'string' || source.trim() === '') return 'direct';
  const value = source.trim().toLowerCase().replace(/^www\./, '');
  return /^[a-z0-9][a-z0-9._ -]{0,59}$/.test(value) ? value : 'other';
}

const deviceOf = (userAgent: string) => (/mobi|android|iphone|ipad/i.test(userAgent) ? 'mobile' : 'desktop');
const countryOf = (country: string) => (/^[A-Z]{2}$/.test(country) ? country : 'XX');

/** Totais por dia, sem ligar uma linha à outra: dá para saber quantos vieram de um país, não quem. */
export function createStatsService(db: Db) {
  const visitors = createVisitorService(db);

  async function add(entries: [StatKind, string][]): Promise<void> {
    const day = today();
    await db
      .insert(dailyStats)
      .values(entries.map(([kind, value]) => ({ day, kind, value, count: 1 })))
      .onConflictDoUpdate({ target: [dailyStats.day, dailyStats.kind, dailyStats.value], set: { count: sql`${dailyStats.count} + 1` } });
  }

  async function top(kind: StatKind, since: string) {
    const total = sql<number>`sum(${dailyStats.count})`;
    return db
      .select({ value: dailyStats.value, count: total })
      .from(dailyStats)
      .where(and(eq(dailyStats.kind, kind), gte(dailyStats.day, since)))
      .groupBy(dailyStats.value)
      .orderBy(desc(total), dailyStats.value)
      .limit(TOP)
      .all();
  }

  return {
    /** Chamado quando a página é nova para a pessoa no dia. Origem, país e aparelho entram só na primeira página. */
    async record(path: string, visitor: Visitor, source: unknown): Promise<void> {
      const entries: [StatKind, string][] = [['page', path]];
      if (await visitors.isNewVisit(visitor, 'site')) {
        entries.push(['visitor', 'all'], ['source', cleanSource(source)], ['country', countryOf(visitor.country)], ['device', deviceOf(visitor.userAgent)]);
      }
      await add(entries);
    },

    async report(days: number): Promise<StatsResponse> {
      const since = new Date(Date.now() - (days - 1) * 86_400_000).toISOString().slice(0, 10);
      const [perDay, pages, sources, countries, devices] = await Promise.all([
        db
          .select({ day: dailyStats.day, count: dailyStats.count })
          .from(dailyStats)
          .where(and(eq(dailyStats.kind, 'visitor'), gte(dailyStats.day, since)))
          .orderBy(dailyStats.day)
          .all(),
        top('page', since),
        top('source', since),
        top('country', since),
        top('device', since),
      ]);
      return { days, visitors: perDay, pages, sources, countries, devices };
    },
  };
}
