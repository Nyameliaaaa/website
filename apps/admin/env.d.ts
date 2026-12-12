import type { D1Database } from '@cloudflare/workers-types';

declare module 'h3' {
	interface H3EventContext {
		cloudflare: {
			env: {
				NYAMELIA_SERVICES: D1Database;
			};
		};
	}
}

export {};
