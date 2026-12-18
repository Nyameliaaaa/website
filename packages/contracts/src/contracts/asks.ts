import { FormInfo, type GETArray, type SerializedDate } from '@website/lib';
import { asks } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

export const askInfo = {
	name: { maxLength: 50, required: false },
	message: { maxLength: 250, required: true },
} satisfies FormInfo;

export const askSchema = createInsertSchema(asks, {
	name: z.string().max(askInfo.name.maxLength, 'ur name is too long').or(z.literal('')),
	message: z
		.string()
		.min(1, 'say something :p')
		.max(askInfo.message.maxLength, 'is this a question or an interrogation'),
}).omit({
	id: true,
	createdAt: true,
	answer: true,
	answeredAt: true,
});

export type POSTAsk = z.infer<typeof askSchema>;

export type AskRow = typeof asks.$inferSelect;
export type GETAskID = SerializedDate<AskRow>;
export type GETAsk = GETArray<GETAskID>;
