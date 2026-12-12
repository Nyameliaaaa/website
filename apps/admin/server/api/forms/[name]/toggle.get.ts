import { createDb, schema } from '~~/server/db';
import { z } from 'zod';
import { eq, not } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);
	const { name } = await getValidatedRouterParams(
		event,
		z.object({
			name: z.coerce.string(),
		}).parse
	);

	const [row] = await db
		.update(schema.enabledForms)
		.set({ enabled: not(schema.enabledForms.enabled) })
		.where(eq(schema.enabledForms.form, name))
		.returning({ enabled: schema.enabledForms.enabled });

	return { success: true, enabled: row?.enabled };
});
