import { Marked } from 'marked';

/**
 * Fetches a GitHub repository's README at build time and renders it to HTML.
 * Returns undefined when the repository or README can't be fetched, so the
 * page can fall back to the project's description instead of failing the build.
 */
export async function getReadmeHtml(repo: string): Promise<string | undefined> {
	let markdown: string;
	try {
		const res = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/README.md`);
		if (!res.ok) return undefined;
		markdown = await res.text();
	} catch {
		return undefined;
	}

	// Relative links and images in a README point into the repository, so make
	// them absolute: links to the GitHub page, images to the raw file.
	const isRelative = (url: string) => !/^([a-z][a-z\d+.-]*:|#|\/\/)/i.test(url);
	const toRepoPath = (url: string) => url.replace(/^\.?\//, '');

	const marked = new Marked({
		gfm: true,
		walkTokens(token) {
			// Keep email addresses off this site (spam scrapers). Plain addresses in text
			// become mailto links when parsed, so this catches both; code is untouched.
			if (token.type === 'link' && token.href.toLowerCase().startsWith('mailto:')) {
				token.href = `https://github.com/${repo}#readme`;
				token.text = 'email on GitHub';
				token.tokens = [{ type: 'text', raw: token.text, text: token.text, escaped: false }];
				return;
			}
			if (token.type === 'link' && isRelative(token.href)) {
				token.href = `https://github.com/${repo}/blob/HEAD/${toRepoPath(token.href)}`;
			}
			if (token.type === 'image' && isRelative(token.href)) {
				token.href = `https://raw.githubusercontent.com/${repo}/HEAD/${toRepoPath(token.href)}`;
			}
		},
	});

	return marked.parse(markdown);
}
