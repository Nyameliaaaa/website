import { createDb, schema } from '$/db';
import { queueNtfy } from '$/lib/ntfy';
import { isFormEnabled } from '$/lib/predicates';
import { verifyTurnstile } from '$/lib/turnstile';
import { MessagePacket, PacketType } from '$/types/packets';
import { mailToSchema, messageSchema, POSTMessage } from '@website/contracts';
import { env } from 'cloudflare:workers';
import { Hono } from 'hono';

const message = new Hono<{ Bindings: Cloudflare.Env }>();
const db = createDb(env.NYAMELIA_SERVICES);

message.post('/', async c => {
	const body = await c.req.json<POSTMessage>();
	const { turnstileToken, ...data } = messageSchema.parse(body);

	const passed = await verifyTurnstile(turnstileToken, c.env.TURNSTILE_SECRET_KEY, c.req.header('CF-Connecting-IP'));
	const enabled = await isFormEnabled('messageForm');

	if (!passed) {
		return c.json({ code: 'TURNSTILE_FAILED', error: 'turnstile failed' }, 400);
	}

	if (!enabled) {
		return c.json({ code: 'DISABLED_FORM', error: 'form is currently disabled!' }, 403);
	}

	await db.insert(schema.messages).values(data);
	await queueNtfy<MessagePacket>(c, { type: PacketType.Message, data });
	return c.json({ success: true }, 201);
});

message.get('/mail', async c => {
	const data = mailToSchema.parse({
		to: c.req.query('to'),
		subject: c.req.query('subject'),
	});

	return c.redirect(`mailto:${data.to}?subject=${encodeURIComponent(`RE: ${data.subject ?? 'N/A'}`)}`);
});

export default message;
