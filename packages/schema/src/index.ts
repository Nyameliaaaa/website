import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const guestbookEntries = sqliteTable('guestbook_entries', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	message: text('message').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.default(sql`(unixepoch())`),
	email: text('email'),
	url: text('url'),
	borderColor: text('border_color'),
	ameliaReply: text('amelia_reply'),
});

export const guestbookReports = sqliteTable('guestbook_reports', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	entryId: integer('entry_id')
		.notNull()
		.references(() => guestbookEntries.id, { onDelete: 'cascade' }),
	message: text('message').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.default(sql`(unixepoch())`),
});

export const messages = sqliteTable('messages', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	email: text('email').notNull(),
	subject: text('subject').notNull(),
	message: text('message').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.default(sql`(unixepoch())`),
	read: integer('read', { mode: 'boolean' }).notNull().default(false),
});

export const statuses = sqliteTable('statuses', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	text: text('text').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.default(sql`(unixepoch())`),
});

export const asks = sqliteTable('asks', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	message: text('message').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.default(sql`(unixepoch())`),
	answer: text('answer'),
	answeredAt: integer('answered_at', { mode: 'timestamp' }),
});

export const enabledForms = sqliteTable('enabled_forms', {
	form: text('form').primaryKey().notNull(),
	enabled: integer('enabled', { mode: 'boolean' }).notNull().default(true),
});
