import { getCollection } from 'astro:content';

/** All posts, newest first. */
export async function getPosts() {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** The first plain paragraph of a Markdown body, for link previews and search results. */
export function getExcerpt(markdown = '') {
	return markdown
		.split(/\n\s*\n/)
		.find((block) => /^[^#>|!`<*-]/.test(block.trim()))
		?.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*~`]/g, '')
		.trim()
		.slice(0, 140);
}
