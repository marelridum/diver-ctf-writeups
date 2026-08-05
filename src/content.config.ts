import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    title: z.string(),
    points: z.number(),
    difficulty: z.string(),
    solvedAt: z.string(),
    solvedDisplay: z.string(),
    answerType: z.enum(['flag', 'map']),
    answer: z.string(),
    publish: z.boolean().default(true),
    evidence: z.array(z.object({
      id: z.string(),
      type: z.enum(['image', 'screenshot', 'comparison']),
      src: z.string().optional(),
      caption: z.string(),
      alt: z.string().optional(),
      status: z.enum(['available', 'pending']).default('pending'),
    })).default([]),
    sources: z.array(z.object({
      label: z.string(),
      url: z.string().url().optional(),
      status: z.enum(['available', 'pending']).default('available'),
    })).default([]),
    redactionRequired: z.boolean().optional(),
  }),
});

export const collections = { writeups };
