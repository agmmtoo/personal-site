import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	// Load Markdown and MDX files in the `src/content/posts/` directory.
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		// Language of the post (BCP 47), e.g. "my" for Burmese.
		lang: z.string().default('en'),
	}),
});

const projects = defineCollection({
	// Each project's `slug` becomes its entry id (and its URL under /projects/).
	// `order` remembers the position in the file, which sets the display order.
	loader: file('./src/data/projects.json', {
		parser: (text) =>
			(JSON.parse(text) as { slug: string }[]).map((project, order) => ({
				id: project.slug,
				order,
				...project,
			})),
	}),
	schema: z.object({
		name: z.string(),
		slug: z.string(),
		order: z.number(),
		description: z.string(),
		url: z.string(),
		tags: z.array(z.string()).default([]),
		// Shown on the landing page.
		featured: z.boolean().default(false),
		// Kept in the data, but not built into pages.
		hidden: z.boolean().default(false),
		// GitHub repository whose README is shown on the project page. Defaults to `agmmtoo/<slug>`.
		repo: z.string().optional(),
	}),
});

export const collections = { posts, projects };
