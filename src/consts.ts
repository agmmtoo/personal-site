// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.
import { profile } from './data/resume';

export const SITE_TITLE = 'agmmtoo';
export const SITE_DESCRIPTION =
	'Aung Myint Myat Oo (agmmtoo): software engineer in Yangon, backend-focused in Go. Projects, writing and resume.';

export const AUTHOR = profile.name;
export const GITHUB_USER = 'agmmtoo';
export const TWITTER_HANDLE = '@agmmtoo';

export const SOCIAL_LINKS = profile.profiles;

/** Default image for link previews (Open Graph / Twitter), in /public. 1200×630. */
export const OG_IMAGE = {
	src: '/og.png',
	width: 1200,
	height: 630,
	alt: 'Aung Myint Myat Oo — software engineer',
};
