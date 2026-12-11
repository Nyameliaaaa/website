import { createDb, schema } from '$/db';
import { sendDiscordPacket } from '$/lib/helpers';
import { isFormEnabled } from '$/lib/predicates';
import { verifyTurnstile } from '$/lib/turnstile';
import { PacketType } from '$/types/packets';
import { askSchema, type GETAsk, POSTAsk } from '@website/contracts';
import { env } from 'cloudflare:workers';
import { desc, getTableColumns, isNotNull } from 'drizzle-orm';
import { Hono } from 'hono';

const asks = new Hono<{ Bindings: Cloudflare.Env }>();
const db = createDb(env.NYAMELIA_SERVICES);
const table = schema.asks;

asks.get('/', async c => {
	const entries = await db
		.select(getTableColumns(table))
		.from(table)
		.where(isNotNull(table.answer))
		.orderBy(desc(table.createdAt));

	const results: GETAsk = {
		data: entries.map(e => ({
			...e,
			createdAt: e.createdAt?.toISOString(),
			answeredAt: e.answeredAt?.toISOString() ?? null,
		})),
	};

	return c.json(results);
});

asks.post('/', async c => {
	const data = await c.req.json<POSTAsk>();
	const { turnstileToken, ...body } = askSchema.parse(data);

	const passed = await verifyTurnstile(turnstileToken, c.env.TURNSTILE_SECRET_KEY, c.req.header('CF-Connecting-IP'));
	const enabled = await isFormEnabled('askAQuestion');

	if (!passed) {
		return c.json({ code: 'TURNSTILE_FAILED', error: 'turnstile failed' }, 400);
	}

	if (!enabled) {
		return c.json({ code: 'DISABLED_FORM', error: 'form is currently disabled!' }, 403);
	}

	const [entry] = await db
		.insert(table)
		.values({
			name: body.name ?? 'anonymous',
			message: body.message,
		})
		.returning();

	await sendDiscordPacket(c, { type: PacketType.Ask, data: entry });

	return c.json({ success: true, id: entry.id }, 201);
});

export default asks;
