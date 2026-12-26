import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per district, named after its slug: src/content/districts/puri.md
// Files starting with an underscore are ignored, so _template.md stays out of the site.
const districts = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/districts' }),
  schema: z.object({
    intro: z.string(),
    bestTime: z.string().optional(),
    gettingThere: z.string().optional(),
  }),
});

export const collections = { districts };
