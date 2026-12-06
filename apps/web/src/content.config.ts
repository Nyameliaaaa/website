import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';
import { optional } from 'astro:schema';

const ramblings = defineCollection({
	loader: glob({ base: './src/content/ramblings', pattern: '**/*.{md,mdx}' }),
	schema: () =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).optional(),
			draft: z.coerce.boolean().default(false),
		}),
});

const info = defineCollection({
	loader: glob({ base: './src/content/info', pattern: '**/*.{md,mdx}' }),
	schema: () =>
		z.object({
			title: z.string(),
			description: z.string(),
			showToc: z.coerce.boolean().optional().default(false),
		}),
});

export const collections = { ramblings, info };
