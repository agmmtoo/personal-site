import type { APIRoute } from 'astro';
import { profile } from '../data/resume';
import { getPosts } from '../utils/posts';
import { getProjects } from '../utils/projects';

// llms.txt (https://llmstxt.org): a short, Markdown map of the site for AI agents.
export const GET: APIRoute = async ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const posts = await getPosts();
	const projects = await getProjects();

	const lines = [
		`# ${profile.name} (${profile.handle})`,
		'',
		`> ${profile.title} in ${profile.location.city}, ${profile.location.country}. The personal site of ${profile.name}: profile, projects and writing.`,
		'',
		profile.summary,
		'',
		'## About',
		'',
		`- [Profile](${url('/resume/')}): focus, skills, roles and certifications`,
		`- [Full resume and contact: LinkedIn](${profile.linkedin.href})`,
		...profile.profiles
			.filter((p) => p.href !== profile.linkedin.href)
			.map((p) => `- [${p.label}](${p.href})`),
		'',
		'## Projects',
		'',
		...projects.map((p) => `- [${p.data.name}](${url(`/projects/${p.id}/`)}): ${p.data.description}`),
		'',
		'## Writing',
		'',
		...posts.map((p) => `- [${p.data.title}](${url(`/writing/${p.id}/`)}): ${p.data.description}`),
		'',
		'## Optional',
		'',
		`- [RSS feed](${url('/rss.xml')})`,
		`- [Sitemap](${url('/sitemap-index.xml')})`,
		'',
	];
	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
