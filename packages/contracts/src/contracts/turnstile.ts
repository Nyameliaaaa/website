import { z } from 'zod';

export function withTurnstile<T extends z.ZodType>(payloadSchema: T) {
	return z.object({
		payload: payloadSchema.nonoptional('missing form payload!'),
		turnstileToken: z.string().min(1, 'please complete the challenge'),
	});
}

export type WithTurnstileReturn<T extends z.ZodType> = z.infer<ReturnType<typeof withTurnstile<T>>>;