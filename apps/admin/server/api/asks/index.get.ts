import { createDb, schema } from '@website/db';
import { desc } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event);
	const data = await db.select().from(schema.asks).orderBy(desc(schema.asks.createdAt));

	return { data };
});
