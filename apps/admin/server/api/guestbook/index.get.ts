import { createDb, schema } from '~~/server/db';
import { desc } from 'drizzle-orm';

export default defineEventHandler(async event => {
	const db = createDb(event.context.cloudflare.env.NYAMELIA_SERVICES);

	const [entries, reports] = await Promise.all([
		db.select().from(schema.guestbookEntries).orderBy(desc(schema.guestbookEntries.createdAt)),
		db.select().from(schema.guestbookReports).orderBy(desc(schema.guestbookReports.createdAt)),
	]);

	const reportsByEntryId = new Map<number, typeof reports>();
	for (const report of reports) {
		const list = reportsByEntryId.get(report.entryId) ?? [];
		list.push(report);
		reportsByEntryId.set(report.entryId, list);
	}

	const data = entries.map(entry => ({
		...entry,
		reports: reportsByEntryId.get(entry.id) ?? [],
	}));

	return { data };
});
