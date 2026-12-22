import { eq, lt } from 'drizzle-orm';
import type { Db } from '../db/client';
import { salts, viewHits } from '../db/schema';

export type Visitor = { ip: string; userAgent: string; country: string };

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function hex(bytes: ArrayBuffer | Uint8Array): string {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function visitorFrom(request: Request): Visitor {
  return {
    ip: request.headers.get('CF-Connecting-IP') ?? '',
    userAgent: request.headers.get('User-Agent') ?? '',
    country: request.headers.get('CF-IPCountry') ?? '',
  };
}

export function createVisitorService(db: Db) {
  async function dailySalt(day: string): Promise<string> {
    await db.insert(salts).values({ day, salt: hex(crypto.getRandomValues(new Uint8Array(32))) }).onConflictDoNothing();
    const row = await db.select({ salt: salts.salt }).from(salts).where(eq(salts.day, day)).get();
    return row!.salt;
  }

  async function dailyHash(visitor: Visitor, scope: string): Promise<string> {
    const salt = await dailySalt(today());
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}|${visitor.ip}|${visitor.userAgent}|${scope}`));
    return hex(digest);
  }

  return {
    dailyHash,

    isBot(visitor: Visitor): boolean {
      return BOT.test(visitor.userAgent);
    },

    async isNewVisit(visitor: Visitor, path: string): Promise<boolean> {
      const hash = await dailyHash(visitor, `views:${path}`);
      const inserted = await db.insert(viewHits).values({ hash, day: today() }).onConflictDoNothing().returning({ hash: viewHits.hash }).get();
      return inserted !== undefined;
    },

    async cleanup(): Promise<void> {
      const day = today();
      await db.delete(viewHits).where(lt(viewHits.day, day));
      await db.delete(salts).where(lt(salts.day, day));
    },
  };
}

export type VisitorService = ReturnType<typeof createVisitorService>;
