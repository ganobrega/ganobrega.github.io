import { sql } from 'drizzle-orm';
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const views = sqliteTable('views', {
  path: text('path').primaryKey(),
  count: integer('count').notNull().default(0),
});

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
