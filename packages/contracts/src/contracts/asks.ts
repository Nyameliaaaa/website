import { type GETArray, type SerializedDate, CATPPUCCIN_MACCHIATO_COLORS } from '@website/lib';
import { asks } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

export const askSchema = createInsertSchema(asks, {
	name: z.string().nonempty("sure but what's ur name buddy pal?"),
	message: z
		.string()
		.min(1, 'say something :p')
		.max(500, 'woah! thats way too long. sorry but there can only be one charmony dove'),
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
