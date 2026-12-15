import { RATELIMITS } from '$/lib/consts';
import { queueNtfy } from '$/lib/ntfy';
import { requireFormEnabled } from '$/middleware/formEnabled';
import { requireRateLimit } from '$/middleware/rateLimit';
import { requireTurnstileWithPayload } from '$/middleware/turnstile';
import { PacketType } from '$/types/packets';
import { askSchema } from '@website/contracts';
import { createDb, schema } from '@website/db';
import { serializeDates } from '@website/lib';
import { desc, getTableColumns, isNotNull } from 'drizzle-orm';
import { Hono } from 'hono';

const asks = new Hono<{ Bindings: Cloudflare.Env }>();

asks.get('/', async c => {
	const db = createDb(c);
	const entries = await db
		.select(getTableColumns(schema.asks))
		.from(schema.asks)
		.where(isNotNull(schema.asks.answer))
		.orderBy(desc(schema.asks.answeredAt));

	return c.json({ data: entries.map(entry => serializeDates(entry)) });
});

asks.post(
	'/',
	requireFormEnabled('askAQuestion'),
	requireRateLimit(...RATELIMITS.ASK_A_QUESTION),
	requireTurnstileWithPayload(askSchema),
	async c => {
		const db = createDb(c);
		const body = c.get('payload');

		const [entry] = await db
			.insert(schema.asks)
			.values({
				name: body.name ?? 'anonymous',
				message: body.message,
			})
			.returning();

		await queueNtfy({ type: PacketType.Ask, data: entry });
		return c.json({ success: true, id: entry.id }, 201);
	}
);

export default asks;
