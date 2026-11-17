<script>
	import { currentPage } from '#lib/store.ts';
	import { navItems, siteBaseUrl } from '#lib/config.ts';
	import { printConsoleMessage } from '#lib/utils/index.ts';

	import '#lib/scss/global.scss';

	import { onMount } from 'svelte';
	import { dev } from '$app/env';
	import { preloadCode } from '$app/navigation';
	import { match } from '$app/paths';
	import { inject } from '@vercel/analytics';
	import { injectSpeedInsights } from '@vercel/speed-insights';
	import { PUBLIC_PLAYWRIGHT_TEST } from '$app/env/public';

	// Do not inject Vercel analytics when running tests
	const isTesting = PUBLIC_PLAYWRIGHT_TEST;

	if (!isTesting) {
		inject({ mode: dev ? 'development' : 'production' });
		injectSpeedInsights();
	}

	export let data;

	$: currentPage.set(data.path);
	$: canonicalUrl = new URL(data.path, siteBaseUrl).href;

	onMount(() => {
		navItems.forEach(async (item) => {
			const matched = await match(item.route);
			if (matched) preloadCode(matched.id);
		});
		preloadCode('/(main)');
		printConsoleMessage();
	});
</script>

<svelte:head>
	<link rel="canonical" href={canonicalUrl} />
</svelte:head>

<slot />
