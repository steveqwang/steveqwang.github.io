// Defines what a blog post / project file must contain.
// If a Markdown file is missing a required field, `npm run build` fails
// and tells you which file and which field.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  // src/content/blog/tech/*.md, essays/*.md and invest/*.md
  loader: glob({ pattern: '{tech,essays,invest}/**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['zh', 'en']).default('zh'),
    draft: z.boolean().default(false),
    // Tech posts: which of the five directions (see src/data/topics.ts).
    topic: z.enum(['llm', 'agents', 'distributed', 'classic', 'ai-eng']).optional(),
    // article = finished long-form; note = learning notes / TIL.
    format: z.enum(['article', 'note']).default('article'),
    // Id of the same post in the other language, e.g. 'tech/agentgate-design-en'.
    // Lists then show only the version matching the 中文/EN switch.
    translation: z.string().optional(),
  }),
});

const projects = defineCollection({
  // src/content/projects/*.md
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      // Optional English title / description, shown when the site is switched to EN.
      titleEn: z.string().optional(),
      descriptionEn: z.string().optional(),
      date: z.coerce.date(),
      // true = the exact month/day is unknown: show only the year (the date is kept for sorting).
      yearOnly: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      status: z.enum(['live', 'wip']).default('live'),
      // Either an external URL ...
      link: z.string().url().optional(),
      // ... or a standalone HTML page placed in public/demos/<name>/index.html,
      // written here as '/demos/<name>/'.
      embed: z.string().startsWith('/demos/').optional(),
      repo: z.string().url().optional(),
      lang: z.enum(['zh', 'en']).default('zh'),
      draft: z.boolean().default(false),
      topic: z.enum(['llm', 'agents', 'distributed', 'classic', 'ai-eng']).optional(),
    })
    .refine((p) => p.status === 'wip' || p.link || p.embed, {
      message: 'A live project needs either `link` or `embed`.',
    }),
});

// Learning map shown at the top of a topic page: src/content/topics/<topic-id>.md
// (llm.md, agents.md, distributed.md, ai-eng.md). The Markdown body is the map.
const topicMaps = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/topics' }),
  schema: z.object({
    // One-sentence "core question" shown big under the topic name.
    core: z.string(),
    coreEn: z.string().optional(),   // English version of `core`, shown in EN mode
    updated: z.coerce.date().optional(),
    lang: z.enum(['zh', 'en']).default('zh'),
  }),
});

// Bookshelf. One file per item: src/content/library/<name>.md
// Fields mirror the Notion "Library｜阅读与思想" database.
const library = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/library' }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    kind: z.enum(['book', 'video', 'podcast', 'article', 'essay']).default('book'),
    shelf: z.enum(['life', 'tech', 'investing', 'other']),
    cover: z.string().optional(),   // short word(s) for the cover when the title is long
    insight: z.string().optional(),     // 核心启发, one or two sentences
    link: z.string().url().optional(),  // 原文链接
    date: z.coerce.date().optional(),   // when you added / read it
    draft: z.boolean().default(false),
  }),
});

// Travel log. One file per trip: src/content/travel/<name>.md
// Fields mirror the Notion "旅行档案" database. The body is optional notes.
const travel = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/travel' }),
  schema: z.object({
    title: z.string(),
    month: z.coerce.date(),             // e.g. 2025-10-01 (month precision)
    status: z.enum(['visited', 'planned']).default('visited'),
    places: z.array(z.string()).default([]),
    summary: z.string().optional(),
    // Up to three photos, served from public/images/travel/ (EXIF stripped). alt describes the scene.
    photos: z.array(z.object({ src: z.string(), alt: z.string() })).max(3).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, topicMaps, library, travel };
