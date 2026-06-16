import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tier: z.enum(['1', '2']),
    rank: z.number(),
    tech: z.array(z.string()),
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    featured: z.boolean().default(false),
    problem: z.string(),
    decisions: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
    features: z.array(z.string()),
    wouldChange: z.string(),
  }),
});

export const collections = { projects };
