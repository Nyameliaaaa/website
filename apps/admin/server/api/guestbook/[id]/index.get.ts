import { z } from 'zod';
import { createDb, schema } from '@website/db';
import { eq } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event);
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

	const reports = await db.select().from(schema.guestbookReports).where(eq(schema.guestbookReports.entryId, id));
	return { entry, reports };
});
