import { eq } from 'drizzle-orm';
import { createDb, schema } from '~~/server/db';

export default defineEventHandler(async event => {
	const id = Number(getRouterParam(event, 'id'));
	if (!Number.isInteger(id)) {
		throw createError({ statusCode: 400, statusMessage: 'invalid ask id' });
	}

	const body = await readBody<{ answer?: string | null }>(event);
	const trimmed = body?.answer?.trim() || null;

	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const [updated] = await db
		.update(schema.asks)
		.set({
			answer: trimmed,
			answeredAt: trimmed ? new Date() : null,
		})
		.where(eq(schema.asks.id, id))
		.returning();

	return { data: updated };
});
