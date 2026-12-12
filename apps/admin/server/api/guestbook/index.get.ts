import { createDb, schema } from '~~/server/db';
import { desc } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const data = await db.select().from(schema.guestbookEntries).orderBy(desc(schema.guestbookEntries.createdAt));

	return { data };
});
