import { createDb, schema } from '$/db';
import { env } from 'cloudflare:workers';
import { eq, not } from 'drizzle-orm';

export const getOrigin = (origin: string) => {
	if (!origin) {
		return null;
	}

	const allowed = ['http://localhost:4321', 'https://nyamelia.pages.dev', 'https://nyamelia.is-immensely.gay'];
	const staging = /^https:\/\/[a-z0-9-]+\.nyamelia\.pages\.dev$/;
	const tunnel = /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;

	if (allowed.includes(origin) || tunnel.test(origin) || staging.test(origin)) {
		return origin;
	}

	return null;
};

export const isFormEnabled = async (formName: string) => {
	const db = createDb(env.NYAMELIA_SERVICES);
	const enabledForms = schema.enabledForms;

	await db.insert(enabledForms).values({ form: formName }).onConflictDoNothing();

	const [form] = await db.selectDistinct().from(enabledForms).where(eq(enabledForms.form, formName));
	console.log(form.enabled);

	return form.enabled;
};

export const toggleFormEnabled = async (formName: string) => {
	const db = createDb(env.NYAMELIA_SERVICES);
	const enabledForms = schema.enabledForms;

	// ensure the row exists first using your schema default
	await db.insert(enabledForms).values({ form: formName }).onConflictDoNothing();

	const [row] = await db
		.update(enabledForms)
		.set({ enabled: not(enabledForms.enabled) })
		.where(eq(enabledForms.form, formName))
		.returning({ enabled: enabledForms.enabled });

	return row?.enabled ?? true;
};
