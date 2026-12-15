import { NtfyOptions, sendNtfy } from '$/lib/ntfy';
import { requireInteropKey } from '$/middleware/withInteropKey';
import { Hono } from 'hono';

const internal = new Hono<{ Bindings: Cloudflare.Env }>();

internal.post('/notify', requireInteropKey(), async c => {
	const body = await c.req.json<NtfyOptions>();
	await sendNtfy(c.env, body);

	return c.json({ success: true }, 201);
});

export default internal;
