import { FormInfo } from '@website/lib';
import { messages } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';

import z from 'zod';

export const messageInfo = {
	name: { maxLength: 50, required: true },
	email: { required: true },
	subject: { maxLength: 75, required: true },
	message: { maxLength: 1000, required: true },
} satisfies FormInfo;

export const messageSchema = createInsertSchema(messages, {
	name: z.string().nonempty('a name is required').max(messageInfo.name.maxLength, {}),
	email: z.email("that doesn't look like a valid email"),
	subject: z.string().nonempty('a subject is required').max(messageInfo.subject.maxLength, "it's a title not an essay"),
	message: z
		.string()
		.nonempty('a message is required')
		.max(messageInfo.message.maxLength, 'this is not a field for your phd'),
}).omit({ id: true, createdAt: true });

export type POSTMessage = z.infer<typeof messageSchema>;
