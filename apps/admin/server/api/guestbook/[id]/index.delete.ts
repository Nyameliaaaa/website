import { createDb, schema } from '~~/server/db';
import { z } from 'zod';
import { eq } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const { id } = await getValidatedRouterParams(
		event,
		z.object({
			id: z.coerce.number(),
		}).parse
	);

	const [entry] = await db.select().from(schema.guestbookEntries).where(eq(schema.guestbookEntries.id, id));

	if (!entry) {
		throw createError({
			statusCode: 404,
			message: 'no entry with that id exists!',
			data: id,
		});
	}

	await db.delete(schema.guestbookEntries).where(eq(schema.guestbookEntries.id, id));
	return { success: true, id };
});
