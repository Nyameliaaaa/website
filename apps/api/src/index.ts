import { getOrigin } from '$/lib/cors';
import { queue } from '$/queue';
import asks from '$/routes/asks';
import guestbook from '$/routes/guestbook';
import internal from '$/routes/internal';
import message from '$/routes/message';
import music from '$/routes/music';
import rss from '$/routes/rss';
import statuses from '$/routes/statuses';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.use(
	'*',
	cors({
		origin: getOrigin,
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

app.route('/api/music', music);
app.route('/api/guestbook', guestbook);
app.route('/api/message', message);
app.route('/api/statuses', statuses);
app.route('/api/asks', asks);
app.route('/internal', internal);
app.route('/', rss);

export { RateLimiter } from '$/lib/rateLimit';
export default {
	fetch: app.fetch,
	queue,
};
