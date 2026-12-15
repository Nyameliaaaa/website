import { RATELIMITS } from '$/lib/consts';
import { queueNtfy } from '$/lib/ntfy';
import { requireFormEnabled } from '$/middleware/formEnabled';
import { requireRateLimit } from '$/middleware/rateLimit';
import { requireTurnstileWithPayload } from '$/middleware/turnstile';
import { MessagePacket, PacketType } from '$/types/packets';
import { messageSchema } from '@website/contracts';
import { createDb, schema } from '@website/db';
import { Hono } from 'hono';

const message = new Hono<{ Bindings: Cloudflare.Env }>();

message.post(
	'/',
	requireFormEnabled('messageForm'),
	requireRateLimit(...RATELIMITS.MESSAGE),
	requireTurnstileWithPayload(messageSchema),
	async c => {
		const db = createDb(c);
		const data = c.get('payload');
		await db.insert(schema.messages).values(data);
		await queueNtfy<MessagePacket>({ type: PacketType.Message, data });
		return c.json({ success: true }, 201);
	}
);

export default message;
