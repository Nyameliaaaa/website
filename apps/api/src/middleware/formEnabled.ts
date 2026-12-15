import { createDb, schema } from '@website/db';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { Context, Next } from 'hono';

const isFormEnabled = async (formName: string) => {
	const db = createDb(env.NYAMELIA_SERVICES);
	const enabledForms = schema.enabledForms;

	await db.insert(enabledForms).values({ form: formName }).onConflictDoNothing();

	const [form] = await db.selectDistinct().from(enabledForms).where(eq(enabledForms.form, formName));
	console.log(form.enabled);

	return form.enabled;
};

export const requireFormEnabled = (formKey: string) => {
	return async (c: Context, next: Next) => {
		const enabled = await isFormEnabled(formKey);
		if (!enabled) {
			return c.json({ code: 'DISABLED_FORM', error: 'form is currently disabled!' }, 403);
		}
		await next();
	};
};
