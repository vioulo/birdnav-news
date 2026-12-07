import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per post: src/content/posts/YYYY-MM-DD-slug.md
// The filename (without extension) is the id and the URL slug.
// Unknown frontmatter keys fail the build (.strict()). See docs/writing.md for the contract.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
        // Date-only YAML (2026-12-04). Parsed as UTC midnight.
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        // One short line next to the post in lists. Up to 60 characters.
        note: z.string().trim().min(1).max(60).optional(),
        // Required key. An empty array is valid; an empty string inside it is not.
        tags: z.array(z.string().trim().min(1)),
        type: z.enum(['digest', 'article']),
        ogImage: image().optional(),
        draft: z.boolean().default(false),
      })
      .strict(),
});

export const collections = { posts };
