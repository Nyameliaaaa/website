import { Context, Next } from 'hono';

export const requireInteropKey = () => {
	return async (c: Context, next: Next) => {
		const key = c.req.header('x-interop-key');

		if (key !== c.env.INTEROP_KEY) {
			return c.json({ success: false }, 401);
		}

		await next();
	};
};
