import { cacheKey } from '$/lib/requests';
import { Context, Next } from 'hono';

export function requireRateLimit(routeName: string, limit: number, windowMs: number) {
	return async (c: Context<{ Bindings: Cloudflare.Env }>, next: Next) => {
		if (c.req.method !== 'POST') {
			return next();
		}

		const ip = c.req.header('cf-connecting-ip') ?? 'anon';
		const key = await cacheKey(routeName, ip);

		const id = c.env.RATE_LIMITER.idFromName(key);
		const stub = c.env.RATE_LIMITER.get(id);

		const res = await stub.fetch('https://do/', {
			method: 'POST',
			body: JSON.stringify({ limit, windowMs }),
		});
		const { allowed, resetMs } = await res.json<{ allowed: boolean; resetMs: number }>();

		if (!allowed) {
			return c.json({ code: 'RATE_LIMITED', error: 'too many requests, try again later' }, 429, {
				'Retry-After': String(Math.ceil(resetMs / 1000)),
			});
		}

		await next();
	};
}
