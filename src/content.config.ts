import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { STATUS_KEYS } from './lib/status';

// Screenshots/photos. Paths are relative to the .mdx file, e.g. "../../assets/shots/<id>/01-home.png".
// The first image is the cover used on cards. kind "phone" renders portrait shots narrower.
const shots = (image: () => z.ZodType) =>
  z.array(z.object({
    src: image(),
    alt: z.string(),
    caption: z.string().optional(),
    kind: z.enum(['desktop', 'phone']).default('desktop'),
  })).default([]);

// Development stage, see src/lib/status.ts. statusNote is a short detail, e.g. "first k3s rollout pending".
const status = { status: z.enum(STATUS_KEYS), statusNote: z.string().optional() };

// Secondary write-ups: everything that isn't one of the main case studies.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    ...status,
    images: shots(image),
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

// The main case studies, written as short blog posts. Shown in the sidebar as log/<id>.md.
const log = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/log' }),
  schema: ({ image }) => z.object({
    ...status,
    images: shots(image),
    // Post headline, e.g. "Turning catalog exports into a weekly worklist".
    title: z.string(),
    // Project name, e.g. "Balloon".
    project: z.string(),
    // One sentence, ~20–30 words, used on cards and as the meta description.
    summary: z.string(),
    category: z.enum(['data', 'infra', 'full-stack', 'ai']),
    // Display order on the home page and in the sidebar (1 = top).
    order: z.number(),
    // The one post shown large at the top of the home page.
    pinned: z.boolean().default(false),
    // 4–8 lowercase tech tags, e.g. ["python", "sqlite", "claude-api"].
    tech: z.array(z.string()),
    // Up to 4 short label/value facts for the post header, e.g. { label: "tests", value: "2,300+" }.
    stats: z.array(z.object({ label: z.string(), value: z.string() })).max(4).default([]),
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    // Optional slug of a related entry in the projects collection.
    related: z.string().optional(),
  }),
});

export const collections = { projects, log };
