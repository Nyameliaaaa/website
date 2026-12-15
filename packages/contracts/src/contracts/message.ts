import { messages } from '@website/schema';
import { createInsertSchema } from 'drizzle-zod';

import z from 'zod';

export const messageSchema = createInsertSchema(messages, {
	name: z.string().nonempty('a name is required'),
	email: z.email("that doesn't look like a valid email"),
	subject: z.string().nonempty('a subject is required'),
	message: z.string().nonempty('a message is required'),
}).omit({ id: true, createdAt: true });

export type POSTMessage = z.infer<typeof messageSchema>;
