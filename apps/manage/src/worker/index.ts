import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.use(
	'*',
	cors({
		origin: origin => origin,
		allowMethods: ['GET', 'POST', 'OPTIONS'],
		allowHeaders: ['Content-Type'],
	})
);

app.onError((err, c) => {
	console.error(`${err}, ${err.stack}`);

	return c.json(
		{
			code: 'GENERAL_ERROR',
			name: err.name,
			error: err.message,
		},
		500
	);
});

app.get('/api/ping', c => c.text('pong'));

export default app;
