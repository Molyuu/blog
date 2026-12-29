import { getCollection } from 'astro:content';

export const SITE_TITLE = "Molyuu's Blog";
export const SITE_DESCRIPTION = '摸鱼的个人博客';

// Always Shanghai time: Netlify builds in UTC, which would put late-night posts on the wrong day.
// The Swedish locale writes dates as YYYY-MM-DD.
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
export const isoDate = (date: Date) => dateFormat.format(date);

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
