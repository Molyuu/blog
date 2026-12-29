import rss from '@astrojs/rss';
import { getExcerpt, getPosts, SITE_DESCRIPTION, SITE_TITLE } from '../blog';

export async function GET({ site }) {
	const posts = await getPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site,
		items: posts.map(({ id, body, data }) => ({
			...data,
			description: getExcerpt(body),
			link: `/blog/${id}/`,
		})),
	});
}
