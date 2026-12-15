import { createDb, schema } from '@website/db';

export default defineEventHandler(async event => {
	const db = createDb(event);
	const data = await db.select().from(schema.enabledForms);

	return { data };
});
