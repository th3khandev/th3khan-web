import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { POST_CATEGORIES, PROJECT_CATEGORIES } from './lib/categories.js'

/**
 * `translationKey` is what pairs the Spanish version with the English one.
 * Both share the value, and the hreflang tags and the language switcher are
 * derived from it. Without it each locale would be an unrelated entry.
 */
const translatable = {
  translationKey: z.string(),
  title: z.string().max(120),
  description: z.string().max(200),
  draft: z.boolean().default(false),
}

/**
 * `image()` resolves the path relative to the entry file and hands Astro the
 * dimensions it needs to optimise and to reserve layout space. It only exists
 * inside a schema function, so each collection spells its cover out.
 */

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      ...translatable,
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.enum(POST_CATEGORIES),
      tags: z.array(z.string()).default([]),
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      /** External canonical URL when the article is syndicated elsewhere. */
      canonical: z.url().optional(),
      featured: z.boolean().default(false),
    }),
})

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      ...translatable,
      /** The three blocks of a case: problem, decision, measurable result. */
      problem: z.string(),
      decision: z.string(),
      result: z.string(),
      year: z.number().int().min(2018),
      category: z.enum(PROJECT_CATEGORIES),
      /** Meta bar on the case page. What he did, and what can be shown of it. */
      role: z.string().optional(),
      status: z.string().optional(),
      stack: z.array(z.string()).default([]),
      repo: z.url().optional(),
      article: z.string().optional(),
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      featured: z.boolean().default(false),
      order: z.number().int().default(999),
    }),
})

export const collections = { blog, projects }
