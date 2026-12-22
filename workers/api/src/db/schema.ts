import { sql } from 'drizzle-orm';
import { index, integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const views = sqliteTable('views', {
  path: text('path').primaryKey(),
  count: integer('count').notNull().default(0),
});

/** Totais do site por dia. Não guarda quem visitou nem liga uma linha à outra. */
export const dailyStats = sqliteTable(
  'daily_stats',
  {
    day: text('day').notNull(),
    kind: text('kind', { enum: ['visitor', 'page', 'source', 'country', 'device'] }).notNull(),
    value: text('value').notNull(),
    count: integer('count').notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.day, t.kind, t.value] })],
);

export const viewHits = sqliteTable(
  'view_hits',
  {
    hash: text('hash').primaryKey(),
    day: text('day').notNull(),
  },
  (t) => [index('view_hits_day_idx').on(t.day)],
);

export const salts = sqliteTable('salts', {
  day: text('day').primaryKey(),
  salt: text('salt').notNull(),
});

export const contacts = sqliteTable(
  'contacts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    createdAt: text('created_at').notNull().default(sql`(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))`),
    day: text('day').notNull(),
    senderHash: text('sender_hash').notNull(),
    name: text('name').notNull(),
    reply: text('reply').notNull(),
    subject: text('subject', { enum: ['project', 'job', 'consulting', 'other'] }).notNull(),
    message: text('message').notNull(),
    locale: text('locale', { enum: ['pt-br', 'en', 'es'] }).notNull(),
    read: integer('read', { mode: 'boolean' }).notNull().default(false),
  },
  (t) => [index('contacts_sender_day_idx').on(t.senderHash, t.day)],
);
