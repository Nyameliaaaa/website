import { queueNtfy } from '$/lib/ntfy';
import { requireFormEnabled } from '$/middleware/formEnabled';
import { requireGuestbookEntry } from '$/middleware/guestbookEntry';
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

guestbook.post('/', requireFormEnabled('guestbookSign'), requireTurnstileWithPayload(postGuestbookSchema), async c => {
	const db = createDb(c);
	const body = c.get('payload');

	const [entry] = await db
		.insert(schema.guestbookEntries)
		.values({
			name: body.name ?? 'anonymous',
			message: body.message,
			email: body.email,
			borderColor: body.borderColor ?? 'pink',
			...(body.url && { url: body.url }),
		})
		.returning();

	await queueNtfy<GuestbookEntryPacket>({ type: PacketType.GuestbookEntry, data: entry });
	return c.json({ success: true, id: entry.id }, 201);
});

guestbook.get('/:id', requireGuestbookEntry(), async c => {
	const entry = c.get('entry');
	const { email, ...publicFields } = serializeDates(entry);
	return c.json(publicFields);
});

guestbook.post(
	'/:id/report',
	requireFormEnabled('guestbookReport'),
	requireGuestbookEntry(),
	requireTurnstileWithPayload(postGuestbookReportSchema),
	async c => {
		const db = createDb(c);
		const body = c.get('payload');
		const entry = c.get('entry');

		await db
			.insert(schema.guestbookReports)
			.values({
				entryId: entry.id,
				body: body.message,
			})
			.returning();

		await queueNtfy<ReportPacket>({
			type: PacketType.Report,
			data: {
				offendingEntry: entry,
				report: body,
			},
		});

		return c.json({ success: true, id: entry.id });
	}
);

export default guestbook;
