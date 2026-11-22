import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/articles', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    original: z.string().url(),
    originalTitle: z.string(),
  }),
});

export const collections = { articles };
