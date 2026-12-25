import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getExcerpt, getPosts } from '../utils/posts';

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
