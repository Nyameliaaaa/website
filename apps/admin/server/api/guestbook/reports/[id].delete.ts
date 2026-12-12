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

	const [report] = await db.select().from(schema.guestbookReports).where(eq(schema.guestbookReports.id, id));

	if (!report) {
		throw createError({
			statusCode: 404,
			message: 'no report with that id exists!',
			data: id,
		});
	}

	await db.delete(schema.guestbookReports).where(eq(schema.guestbookReports.id, id));
	return { success: true, id };
});
