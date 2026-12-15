import { GETStatus, GETStatusLatest } from '@website/contracts';
import { createDb, schema } from '@website/db';
import { desc } from 'drizzle-orm';
import { Hono } from 'hono';

const statuses = new Hono<{ Bindings: Cloudflare.Env }>();

statuses.get('/', async c => {
	const db = createDb(c);
	const entries = await db.select().from(schema.statuses).orderBy(desc(schema.statuses.createdAt));
	const result: GETStatus = {
		data: entries.map(e => ({
			...e,
			createdAt: e.createdAt.toISOString(),
		})),
	};

	return c.json(result, 200, { 'Cache-Control': 'public, max-age=120' });
});

statuses.get('/latest', async c => {
	const db = createDb(c);
	const [entry] = await db.select().from(schema.statuses).orderBy(desc(schema.statuses)).limit(1);
	const result: GETStatusLatest = {
		...entry,
		createdAt: entry.createdAt.toISOString(),
	};

	return c.json(result, 200, { 'Cache-Control': 'public, max-age=120' });
});

export default statuses;
