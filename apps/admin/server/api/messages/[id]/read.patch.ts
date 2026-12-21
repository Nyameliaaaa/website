import { createDb, schema } from '@website/db';
import { z } from 'zod';
import { eq, not } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event);
	const { id } = await getValidatedRouterParams(
		event,
		z.object({
			id: z.coerce.number(),
		}).parse
	);

	const [row] = await db
		.update(schema.messages)
		.set({ read: not(schema.messages.read) })
		.where(eq(schema.messages.id, id))
		.returning({ read: schema.messages.read });

	return { success: true, read: row?.read };
});
