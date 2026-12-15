import { z } from 'zod';
import { Context, Next } from 'hono';
import { withTurnstile } from '@website/contracts';

interface TurnstileResult {
	success: boolean;
	'error-codes'?: string[];
	action?: string;
	hostname?: string;
}

const verifyTurnstile = async (
	token: string | undefined | null,
	secret: string,
	remoteip?: string | null
): Promise<boolean> => {
	if (!token) return false;

	const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			secret,
			response: token,
			...(remoteip ? { remoteip } : {}),
		}),
	});

	const result: TurnstileResult = await res.json();
	return result.success;
};

export const requireTurnstileWithPayload = <T extends z.ZodType>(schema: T) => {
	return async (c: Context<{ Bindings: Cloudflare.Env; Variables: { payload: z.infer<T> } }>, next: Next) => {
		const body = await c.req.json();
		const parsed = withTurnstile(schema).safeParse(body);

		if (!parsed.success) {
			return c.json({ code: 'INVALID_BODY', error: z.treeifyError(parsed.error) }, 400);
		}

		const { payload, turnstileToken } = parsed.data;

		const passed = await verifyTurnstile(turnstileToken, c.env.TURNSTILE_SECRET_KEY, c.req.header('CF-Connecting-IP'));
		if (!passed) {
			return c.json({ code: 'TURNSTILE_FAILED', error: 'turnstile failed' }, 400);
		}

		c.set('payload', payload);
		await next();
	};
};
