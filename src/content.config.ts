// The guides: one markdown file per language and guide, src/guides/<lang>/<id>.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/guides' }),
  schema: z.object({
    title: z.string(),
    /** the <title>, when it should differ from the heading */
    seoTitle: z.string().optional(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

export const collections = { guides };
