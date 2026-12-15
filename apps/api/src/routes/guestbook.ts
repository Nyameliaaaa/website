import { RATELIMITS } from '$/lib/consts';
import { queueNtfy } from '$/lib/ntfy';
import { requireFormEnabled } from '$/middleware/formEnabled';
import { requireGuestbookEntry } from '$/middleware/guestbookEntry';
import { requireRateLimit } from '$/middleware/rateLimit';
import { requireTurnstileWithPayload } from '$/middleware/turnstile';
import { type GuestbookEntryPacket, PacketType, type ReportPacket } from '$/types/packets';
import { postGuestbookReportSchema, postGuestbookSchema } from '@website/contracts';
import { createDb, schema } from '@website/db';
import { serializeDates } from '@website/lib';
import { desc, getTableColumns } from 'drizzle-orm';
import { Hono } from 'hono';

const guestbook = new Hono<{ Bindings: Cloudflare.Env }>();

guestbook.get('/', async c => {
	const db = createDb(c);
	const { email, ...publicFields } = getTableColumns(schema.guestbookEntries);

	const entries = await db
		.select(publicFields)
		.from(schema.guestbookEntries)
		.orderBy(desc(schema.guestbookEntries.createdAt));

	return c.json({ data: entries.map(entry => serializeDates(entry)) });
});

guestbook.post(
	'/',
	requireFormEnabled('guestbookSign'),
	requireRateLimit(...RATELIMITS.GUESTBOOK_SIGN),
	requireTurnstileWithPayload(postGuestbookSchema),
	async c => {
		const db = createDb(c);
		const body = c.get('payload');

		const [entry] = await db
			.insert(schema.guestbookEntries)
			.values({
				name: body.name ?? 'anonymous',
				message: body.message,
				borderColor: body.borderColor ?? 'pink',
				...(body.email && { email: body.email }),
				...(body.url && { url: body.url }),
			})
			.returning();

		await queueNtfy<GuestbookEntryPacket>({ type: PacketType.GuestbookEntry, data: entry });
		return c.json({ success: true, id: entry.id }, 201);
	}
);

guestbook.get('/:id', requireGuestbookEntry(), async c => {
	const entry = c.get('entry');
	const { email, ...publicFields } = serializeDates(entry);
	return c.json(publicFields);
});

guestbook.post(
	'/:id/report',
	requireFormEnabled('guestbookReport'),
	requireGuestbookEntry(),
	requireRateLimit(...RATELIMITS.GUESTBOOK_REPORT),
	requireTurnstileWithPayload(postGuestbookReportSchema),
	async c => {
		const db = createDb(c);
		const { message } = c.get('payload');
		const offendingEntry = c.get('entry');

		const [report] = await db
			.insert(schema.guestbookReports)
			.values({ entryId: offendingEntry.id, message })
			.returning();

		await queueNtfy<ReportPacket>({
			type: PacketType.Report,
			data: { offendingEntry, report },
		});

		return c.json({ success: true, offendingEntryId: offendingEntry.id, reportId: report.id });
	}
);

export default guestbook;
