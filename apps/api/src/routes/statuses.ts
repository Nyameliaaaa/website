import { GETStatus, GETStatusLatest } from '@website/contracts';
import { createDb, schema } from '@website/db';
import { desc } from 'drizzle-orm';
import { Hono } from 'hono';
import { serializeDates } from '@website/lib';


const statuses = new Hono<{ Bindings: Cloudflare.Env }>();

statuses.get('/', async c => {
	const db = createDb(c);
	const entries = await db.select().from(schema.statuses).orderBy(desc(schema.statuses.createdAt));
	return c.json({ data: entries.map(entry => serializeDates(entry)) }, 200, { 'Cache-Control': 'public, max-age=120' });
});

statuses.get('/latest', async c => {
	const db = createDb(c);
	const [entry] = await db.select().from(schema.statuses).orderBy(desc(schema.statuses.createdAt)).limit(1);
	return c.json(serializeDates(entry), 200, { 'Cache-Control': 'public, max-age=120' });
});

export default statuses;
