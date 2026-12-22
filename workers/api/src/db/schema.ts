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
