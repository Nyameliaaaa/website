import { createDb, schema } from '@website/db';
import { eq } from 'drizzle-orm';
import { Context, Next } from 'hono';

const isFormEnabled = async (c: Context, formName: string) => {
	const db = createDb(c.env.NYAMELIA_SERVICES);

	await db.insert(schema.enabledForms).values({ form: formName }).onConflictDoNothing();
	const [form] = await db.selectDistinct().from(schema.enabledForms).where(eq(schema.enabledForms.form, formName));

	return form.enabled;
};

export const requireFormEnabled = (formKey: string) => {
	return async (c: Context, next: Next) => {
		const enabled = await isFormEnabled(c, formKey);

		if (!enabled) {
			return c.json({ code: 'DISABLED_FORM', error: 'this form is currently disabled!' }, 403);
		}

		await next();
	};
};
