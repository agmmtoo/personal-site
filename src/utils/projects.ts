import { getCollection } from 'astro:content';

/** Projects in the order they are listed in `src/data/projects.json`, minus hidden ones. */
export async function getProjects() {
	return (await getCollection('projects'))
		.filter((project) => !project.data.hidden)
		.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects() {
	return (await getProjects()).filter((project) => project.data.featured);
}
