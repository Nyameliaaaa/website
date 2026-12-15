import { createDb, schema } from '@website/db';

export default defineEventHandler(async event => {
	const body = await readBody<{ text?: string }>(event);
	const text = body?.text?.trim();

	if (!text) {
		throw createError({ statusCode: 400, statusMessage: 'status text is required' });
	}

	const db = createDb(event);
	const [created] = await db.insert(schema.statuses).values({ text }).returning();

	return { data: created };
});
