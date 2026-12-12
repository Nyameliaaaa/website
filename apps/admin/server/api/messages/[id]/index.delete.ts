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

	await db.delete(schema.messages).where(eq(schema.messages.id, id));
	return { success: true, id };
});
