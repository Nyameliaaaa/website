import { type GETArray, type SerializedDate, CATPPUCCIN_MACCHIATO_COLORS, FormInfo } from '@website/lib';
import { guestbookEntries, guestbookReports } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

export const guestbookSignInfo = {
	name: { maxLength: 50, required: true },
	email: { required: false },
	message: { maxLength: 250, required: true },
	url: { maxLength: 50, required: false },
	borderColor: { required: true },
} satisfies FormInfo;

export const guestbookSignSchema = createInsertSchema(guestbookEntries, {
	name: z
		.string()
		.nonempty("sure but what's ur name buddy pal?")
		.max(guestbookSignInfo.name.maxLength, 'ur name is too long'),
	email: z.email("doesn't look like an email to me :p").or(z.literal('')),
	message: z
		.string()
		.min(1, 'say something :p')
		.max(
			guestbookSignInfo.message.maxLength,
			'woah! thats way too long. sorry but there can only be one charmony dove'
		),
	url: z
		.httpUrl('are you sure thats a website?')
		.max(guestbookSignInfo.url.maxLength, 'where is that url going')
		.or(z.literal('')),
	borderColor: z.enum(CATPPUCCIN_MACCHIATO_COLORS, 'not a valid border color name!'),
}).omit({
	ameliaReply: true,
	id: true,
	createdAt: true,
});

export const guestbookReportInfo = {
	message: { maxLength: 250, required: true },
} satisfies FormInfo;

export const postGuestbookReportSchema = createInsertSchema(guestbookReports, {
	message: z
		.string()
		.nonempty('a message is required!')
		.max(guestbookReportInfo.message.maxLength, 'what are you even saying'),
}).omit({ entryId: true, createdAt: true, id: true });

export type POSTGuestbook = z.infer<typeof guestbookSignSchema>;
export type POSTGuestbookIDReport = z.infer<typeof postGuestbookReportSchema>;

export type GuestbookRow = typeof guestbookEntries.$inferSelect;
export type GETGuestbookID = Omit<SerializedDate<GuestbookRow>, 'email'>;
export type GETGuestbook = GETArray<GETGuestbookID>;
