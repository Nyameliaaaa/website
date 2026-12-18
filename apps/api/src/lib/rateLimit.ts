import { DurableObject } from 'cloudflare:workers';

export class RateLimiter extends DurableObject {
	state: DurableObjectState;

	constructor(state: DurableObjectState, env: Cloudflare.Env) {
		super(state, env);
		this.state = state;
	}

	async fetch(request: Request) {
		const { limit, windowMs } = await request.json<{ limit: number; windowMs: number }>();
		const now = Date.now();

		let data = (await this.state.storage.get<{ count: number; start: number }>('data')) ?? {
			count: 0,
			start: now,
		};

		if (now - data.start > windowMs) {
			data = { count: 0, start: now };
		}

		data.count++;
		await this.state.storage.put('data', data);

		const allowed = data.count <= limit;
		const resetMs = data.start + windowMs - now;

		return new Response(JSON.stringify({ allowed, remaining: Math.max(0, limit - data.count), resetMs }), {
			status: allowed ? 200 : 429,
		});
	}
}
