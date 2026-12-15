import { createDb, schema } from '@website/db';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { Context, Next } from 'hono';

type Bindings = Cloudflare.Env;
const guestbookEntries = schema.guestbookEntries;

export function requireGuestbookEntry() {
	return async (
		c: Context<{ Bindings: Bindings; Variables: { entry: typeof guestbookEntries.$inferSelect } }>,
		next: Next
	) => {
		const db = createDb(env.NYAMELIA_SERVICES);
		const _id = c.req.param('id');

		if (!Number.isFinite(Number(_id))) {
			return c.json({ error: 'INVALID_ID', description: 'the ID is not a number' }, 422);
		}

		const id = Number(_id);
		const [entry] = await db.selectDistinct().from(guestbookEntries).where(eq(guestbookEntries.id, id));

		if (!entry) {
			return c.json({ error: 'ENTRY_NOT_FOUND', description: 'that entry does not exist' }, 404);
		}

		c.set('entry', entry);
		await next();
	};
}
