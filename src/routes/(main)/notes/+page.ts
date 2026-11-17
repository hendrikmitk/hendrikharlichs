import type { Post } from '#lib/types/index.ts';

export const load = async ({ fetch }) => {
	const response = await fetch('api/posts');
	const posts: Post[] = await response.json();

	return {
		posts
	};
};
