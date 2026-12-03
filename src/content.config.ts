import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    description: z.string(),
    order: z.number().int().nonnegative().default(100),
  }),
});

export const collections = { notes };
