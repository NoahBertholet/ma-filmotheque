import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const films = pgTable('films', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  director: text('director').notNull(),
  year: integer('year').notNull(),
  review: text('review').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
