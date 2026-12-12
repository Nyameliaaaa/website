import { createDb, schema } from '~~/server/db';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const data = await db.select().from(schema.guestbookEntries);

	return { data };
});
