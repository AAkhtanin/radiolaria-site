import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const pageFields = {
  id: z.string(),
  route: z.string().regex(/^\/(?:[a-z0-9-]+\/)*$/),
  title: z.string(),
  visitor_question: z.string(),
  short_answer: z.string(),
  genre: z.string(),
  sources: z.array(z.string()).min(1),
  related_pages: z.array(z.string()),
  updated_at: z.string(),
};
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages', retainBody: true }),
  schema: z.object(pageFields),
});
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases', retainBody: true }),
  schema: z.object({ ...pageFields,
    task: z.string(), roles: z.array(z.string()), observed_result: z.string(),
    case_identity: z.string(), source_basis: z.array(z.string()), limits: z.array(z.string()),
  }),
});
export const collections = { pages, cases };
