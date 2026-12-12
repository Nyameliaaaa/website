import { createDb, schema } from '../db';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const guestbookEntries = await db.select().from(schema.guestbookEntries);
	return guestbookEntries;
});
