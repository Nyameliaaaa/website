import type { Packet } from '$/types/packets';
import type { Context } from 'hono';

export const sendNtfy = async <T extends Packet>(c: Context<{ Bindings: Cloudflare.Env }>, object: T) => {
	await c.env.ntfy.send({
		workerUrl: new URL(c.req.raw.url).origin,
		...object,
	} as T);
};
