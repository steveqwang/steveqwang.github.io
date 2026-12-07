// Defines what a blog post / project file must contain.
// If a Markdown file is missing a required field, `npm run build` fails
// and tells you which file and which field.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  // src/content/blog/tech/*.md  and  src/content/blog/essays/*.md
  loader: glob({ pattern: '{tech,essays}/**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['zh', 'en']).default('zh'),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  // src/content/projects/*.md
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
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
    })
    .refine((p) => p.status === 'wip' || p.link || p.embed, {
      message: 'A live project needs either `link` or `embed`.',
    }),
});

export const collections = { blog, projects };
