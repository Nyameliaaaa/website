import { type GETArray, type SerializedDate, CATPPUCCIN_MACCHIATO_COLORS } from '@website/lib';
import { asks } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

export const askSchema = createInsertSchema(asks, {
	name: z.string().or(z.literal('')),
	message: z.string().min(1, 'say something :p').max(500, 'is this a question or an interrogation'),
})
	.omit({
		id: true,
		createdAt: true,
		answer: true,
		answeredAt: true,
	})
	.extend({ turnstileToken: z.string().min(1, 'please complete the challenge') });

export type POSTAsk = z.infer<typeof askSchema>;

export type AskRow = typeof asks.$inferSelect;
export type GETAskID = SerializedDate<AskRow>;
export type GETAsk = GETArray<GETAskID>;
