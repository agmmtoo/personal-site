import { getCollection } from 'astro:content';

/** All posts, newest first. */
export async function getPosts() {
	return (await getCollection('posts')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export async function getTags() {
	const posts = await getPosts();
	return [...new Set(posts.flatMap((post) => post.data.tags))].sort();
}
