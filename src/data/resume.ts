// A short professional profile, not a full resume.
//
// The full resume lives on LinkedIn. This site deliberately leaves out anything
// that makes spam or targeted phishing easy: no email, no phone, no employer
// names, no detailed work history. Keep it that way when editing: this repo is
// public, so whatever is written here is public too, even if a page hides it.
//
// The /resume/ page, the home page's About section, /llms.txt and the JSON-LD
// (structured data for search engines) are all generated from this file.

export interface Link {
	label: string;
	href: string;
}

export const profile = {
	name: 'Aung Myint Myat Oo',
	givenName: 'Aung Myint Myat',
	familyName: 'Oo',
	handle: 'agmmtoo',
	title: 'Software Engineer',
	location: { city: 'Yangon', country: 'Myanmar', countryCode: 'MM' },

	/** Where the full resume lives, and the way to get in touch. */
	linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/agmmtoo' } as Link,
	profiles: [
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/agmmtoo' },
		{ label: 'GitHub', href: 'https://github.com/agmmtoo' },
		{ label: 'Twitter', href: 'https://twitter.com/agmmtoo' },
	] as Link[],

	summary:
		'Software engineer with 4+ years on production web applications, currently backend-focused in Go. I work across React and Next.js front ends, Go and Node.js services, PostgreSQL and MongoDB, and the REST, gRPC and webhook integrations between them. Comfortable in code I didn’t write: tracing a request from the browser to the database and back, and reviewing changes before they ship.',

	skills: [
		{ label: 'Languages', items: ['Go', 'TypeScript', 'JavaScript', 'SQL'] },
		{ label: 'Frontend', items: ['React', 'Next.js', 'React Query', 'Redux', 'Storybook'] },
		{ label: 'Backend', items: ['Echo', 'GORM', 'pgx', 'Node.js', 'REST', 'gRPC', 'webhooks'] },
		{ label: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'SQS'] },
		{ label: 'Infrastructure', items: ['AWS', 'GCP', 'Docker', 'GitHub Actions'] },
		{ label: 'Observability', items: ['Grafana', 'Prometheus', 'Loki', 'OpenTelemetry', 'Sentry'] },
	],

	/** Roles only. Employers and details are on LinkedIn. */
	experience: [
		{ role: 'Software Engineer, Backend', focus: 'Go', start: 2023 },
		{ role: 'Full Stack Engineer', focus: 'TypeScript', start: 2022, end: 2023 },
		{ role: 'Frontend Developer', focus: 'JavaScript', start: 2021, end: 2022 },
	] as { role: string; focus: string; start: number; end?: number }[],

	certifications: [
		{
			name: 'Associate Cloud Engineer',
			issuer: 'Google Cloud',
			href: 'https://www.credly.com/badges/8767b4da-b6f9-4e09-9eea-921cf5cc8d7f',
		},
		{
			name: 'MongoDB Associate Developer',
			issuer: 'MongoDB',
			href: 'https://www.credly.com/badges/d7c4ddd0-4ca2-43aa-91a7-8611a4a06d5b',
		},
		{
			name: 'GitHub Advanced Security',
			issuer: 'GitHub',
			href: 'https://www.credly.com/badges/884f93d6-d8ef-426d-b4b8-1ef11e94bbe3',
		},
	],

	languages: ['Burmese', 'English'],
};
