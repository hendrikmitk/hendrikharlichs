import { getPosts } from '#lib/utils/index.ts';
import { json } from '@sveltejs/kit';

export const GET = () => {
	const posts = getPosts();
	return json(posts);
};
