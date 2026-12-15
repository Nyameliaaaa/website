import * as schema from '@website/schema';
import { drizzle } from 'drizzle-orm/d1';
import { H3Event } from 'h3';
import { Context } from 'hono';

export function createDb(eventOrDb: H3Event | Context | D1Database) {
	let d1: D1Database;

	if (eventOrDb instanceof H3Event) {
		// @ts-expect-error h3event doesnt have a type for this in this package :p
		d1 = eventOrDb.context.cloudflare.env.NYAMELIA_SERVICES;
	} else if (eventOrDb instanceof Context) {
		d1 = eventOrDb.env.NYAMELIA_SERVICES;
	} else if (typeof (eventOrDb as D1Database)?.prepare === 'function') {
		d1 = eventOrDb as D1Database;
	} else {
		throw new Error('missing d1!');
	}

	return drizzle(d1, { schema });
}

export { schema };
