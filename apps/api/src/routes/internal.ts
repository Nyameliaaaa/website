import { NtfyOptions, sendNtfy } from '$/lib/ntfy';
import { Hono } from 'hono';

const internal = new Hono<{ Bindings: Cloudflare.Env }>();

internal.post('/notify', async c => {
	const key = c.req.header('x-interop-key');

	if (key !== c.env.INTEROP_KEY) {
		return c.json({ success: false }, 401);
	}

	const body = await c.req.json<NtfyOptions>();
	await sendNtfy(c.env, body);

	return c.json({ success: true }, 201);
});

export default internal;
