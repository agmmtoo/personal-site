// JSON-LD (schema.org) helpers. Search engines and AI agents read these to
// understand who the site is about and what each page is.
//
// Only public, low-risk facts go here: no email, phone or employer (see
// src/data/resume.ts). LinkedIn, listed in `sameAs`, has the rest.
import { profile } from '../data/resume';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

type Thing = Record<string, unknown>;

export const personId = (site: URL) => new URL('/#person', site).href;
export const websiteId = (site: URL) => new URL('/#website', site).href;

/** A short Person, referenced from every page by its @id. */
export function personSummary(site: URL): Thing {
	return {
		'@type': 'Person',
		'@id': personId(site),
		name: profile.name,
		alternateName: profile.handle,
		url: site.href,
		jobTitle: profile.title,
		sameAs: profile.profiles.map((p) => p.href),
	};
}

/** The fuller Person used on /resume/: skills, credentials and languages. */
export function personFull(site: URL): Thing {
	const p = profile;
	return {
		...personSummary(site),
		givenName: p.givenName,
		familyName: p.familyName,
		description: p.summary,
		homeLocation: { '@type': 'Place', name: `${p.location.city}, ${p.location.country}` },
		knowsAbout: p.skills.flatMap((s) => s.items),
		knowsLanguage: p.languages.map((name) => ({ '@type': 'Language', name })),
		hasCredential: p.certifications.map((c) => ({
			'@type': 'EducationalOccupationalCredential',
			name: c.name,
			credentialCategory: 'certification',
			recognizedBy: { '@type': 'Organization', name: c.issuer },
			url: c.href,
		})),
	};
}

export function website(site: URL): Thing {
	return {
		'@type': 'WebSite',
		'@id': websiteId(site),
		url: site.href,
		name: SITE_TITLE,
		description: SITE_DESCRIPTION,
		inLanguage: 'en',
		author: { '@id': personId(site) },
		publisher: { '@id': personId(site) },
	};
}

/** Breadcrumbs, e.g. Home › Writing › Post title. Each crumb is [name, path]. */
export function breadcrumbs(site: URL, crumbs: [string, string][]): Thing {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: [['Home', '/'], ...crumbs].map(([name, path], i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name,
			item: new URL(path, site).href,
		})),
	};
}

/** Wraps nodes into one JSON-LD document. */
export function graph(...nodes: Thing[]) {
	return { '@context': 'https://schema.org', '@graph': nodes };
}
