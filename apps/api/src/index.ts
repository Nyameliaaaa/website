import { getOrigin } from '$/lib/predicates';
import { queue } from '$/queue';
import discord from '$/routes/discord';
import guestbook from '$/routes/guestbook';
import music from '$/routes/music';
import message from '$/routes/message';
import rss from '$/routes/rss';
import statuses from '$/routes/statuses';
import asks from '$/routes/asks';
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
			name: err.name,
			msg: err.message,
			tip: 'try checking for malformed JSON',
		},
		500
	);
});

app.route('/api/discord', discord);
app.route('/api/music', music);
app.route('/api/guestbook', guestbook);
app.route('/api/message', message);
app.route('/api/statuses', statuses);
app.route('/api/asks', asks);
app.route('/', rss);

export default {
	fetch: app.fetch,
	queue,
};
