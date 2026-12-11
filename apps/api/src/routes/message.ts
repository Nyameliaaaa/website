import { sendDiscordPacket } from '$/lib/helpers';
import { verifyTurnstile } from '$/lib/turnstile';
import { MessagePacket, PacketType } from '$/types/packets';
import { mailToSchema, messageSchema, POSTMessage } from '@website/contracts';
import { Hono } from 'hono';

const message = new Hono<{ Bindings: Cloudflare.Env }>();

message.post('/', async c => {
	const body = await c.req.json<POSTMessage>();
	const { turnstileToken, ...data } = messageSchema.parse(body);

	const passed = await verifyTurnstile(turnstileToken, c.env.TURNSTILE_SECRET_KEY, c.req.header('CF-Connecting-IP'));

	if (!passed) {
		return new Response('turnstile failed', { status: 403 });
	}

	await sendDiscordPacket<MessagePacket>(c, { type: PacketType.Message, data });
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
