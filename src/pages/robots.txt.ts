import type { APIRoute } from 'astro';

// Everyone, including search engines and AI agents, may read the whole site.
// To keep a crawler out, add e.g. "User-agent: GPTBot\nDisallow: /".
export const GET: APIRoute = ({ site }) =>
	new Response(
		[
			'User-agent: *',
			'Allow: /',
			'',
			`Sitemap: ${new URL('sitemap-index.xml', site).href}`,
			'',
			`# A plain-text guide to this site for AI agents: ${new URL('llms.txt', site).href}`,
			'',
		].join('\n'),
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
	);
