import type { Packet } from '$/types/packets';
import type { Context } from 'hono';

export interface NtfyOptions {
	title: string;
	message: string;
	priority?: 'min' | 'low' | 'default' | 'high' | 'urgent';
	tags?: string[];
	click?: string;
}

export const queueNtfy = async <T extends Packet>(c: Context<{ Bindings: Cloudflare.Env }>, object: T) => {
	await c.env.ntfy.send({
		workerUrl: new URL(c.req.raw.url).origin,
		...object,
	} as T);
};

export const sendNtfy = async (env: Cloudflare.Env, opts: NtfyOptions) => {
	await fetch(`https://ntfy.sh/${env.NTFY_TOPIC}`, {
		method: 'POST',
		body: opts.message,
		headers: {
			Title: opts.title,
			...(opts.priority && { Priority: opts.priority }),
			...(opts.tags && { Tags: opts.tags.join(',') }),
			...(opts.click && { Click: opts.click }),
		},
	});
};
