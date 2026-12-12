import { eq } from 'drizzle-orm';
import { createDb, schema } from '~~/server/db';

export default defineEventHandler(async event => {
	const id = Number(getRouterParam(event, 'id'));
	if (!Number.isInteger(id)) {
		throw createError({ statusCode: 400, statusMessage: 'invalid ask id' });
	}

	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	await db.delete(schema.asks).where(eq(schema.asks.id, id));

	return { ok: true };
});
