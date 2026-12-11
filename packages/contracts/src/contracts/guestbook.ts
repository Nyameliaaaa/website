import { type GETArray, type SerializedDate, CATPPUCCIN_MACCHIATO_COLORS } from '@website/lib';
import { guestbookEntries } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

export const postGuestbookSchema = createInsertSchema(guestbookEntries, {
	name: z.string().nonempty("sure but what's ur name buddy pal?"),
	email: z.email("doesn't look like an email to me :p").or(z.literal('')),
	message: z
		.string()
		.min(1, 'say something :p')
		.max(500, 'woah! thats way too long. sorry but there can only be one charmony dove'),
	url: z.url('are you sure thats a website?').or(z.literal('')),
	borderColor: z.enum(CATPPUCCIN_MACCHIATO_COLORS, 'not a valid border color name!'),
})
	.omit({
		ameliaReply: true,
		id: true,
		createdAt: true,
	})
	.extend({ turnstileToken: z.string().min(1, 'please complete the challenge') });

export const postGuestbookReportSchema = z.object({
	message: z.string().nonempty('a message is required!'),
	turnstileToken: z.string().min(1, 'please complete the challenge'),
});

export type POSTGuestbook = z.infer<typeof postGuestbookSchema>;
export type POSTGuestbookIDReport = z.infer<typeof postGuestbookReportSchema>;

export type GuestbookRow = typeof guestbookEntries.$inferSelect;
export type GETGuestbookID = Omit<SerializedDate<GuestbookRow>, 'email'>;
export type GETGuestbook = GETArray<GETGuestbookID>;
