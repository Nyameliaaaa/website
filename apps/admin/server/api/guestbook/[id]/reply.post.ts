import { z } from 'zod';
import { createDb, schema } from '~~/server/db';
import { eq } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);

	const body = await readValidatedBody(
		event,
		z.object({
			reply: z.string().nullable(),
		}).parse
	);

	const { id } = await getValidatedRouterParams(
		event,
		z.object({
			id: z.coerce.number(),
		}).parse
	);

	const [newEntry] = await db
		.update(schema.guestbookEntries)
		.set({ ameliaReply: body.reply })
		.where(eq(schema.guestbookEntries.id, id))
		.returning();

	if (!newEntry) {
		throw createError({
			statusCode: 404,
			message: 'no entry with that id exists!',
			data: id,
		});
	}

	return { data: newEntry };
});
