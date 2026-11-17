import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'url';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),

			extensions: ['.svelte', '.md'],

			preprocess: [
				vitePreprocess(),
				mdsvex({
					extensions: ['.md'],
					// @ts-expect-error mdsvex uses older unified types than the rehype plugins
					rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings]
				})
			]
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				loadPaths: [fileURLToPath(new URL('./src/lib/scss', import.meta.url))],
				additionalData: `@use "abstracts/breakpoints" as *; @use "abstracts/mixins" as *;`
			}
		}
	}
});
