<script lang="ts">
	import { defaultAuthor, siteTitle } from '#lib/config.ts';
	import { formatDate } from '#lib/utils/index.ts';

	export let data;

	const { content, created, slug, summary, keywords, title, updated } = data;

	// Delegate clicks on the article so clicking anywhere on a heading scrolls
	// to it, mirroring its '#' autolink anchor. Setting the hash triggers the
	// same native scroll and URL update the anchor would.
	function scrollToHeadingOnClick(node: HTMLElement) {
		function handleClick(event: MouseEvent) {
			const heading = (event.target as HTMLElement).closest('h2, h3');

			if (heading?.id) {
				location.hash = heading.id;
			}
		}

		node.addEventListener('click', handleClick);

		return {
			destroy() {
				node.removeEventListener('click', handleClick);
			}
		};
	}
</script>

<svelte:head>
	<title>{title} | {siteTitle}</title>
	<meta name="description" content={summary} />
	<meta name="keywords" content={keywords} />
	<meta name="author" content={defaultAuthor} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content="{title} | {siteTitle}" />
	<meta property="og:description" content={summary} />
	<meta
		property="og:image"
		content={`https://hendrikharlichs.de/${slug}.png`}
	/>
	<meta name="twitter:title" content="{title} | {siteTitle}" />
	<meta name="twitter:description" content={summary} />
	<meta
		name="twitter:image"
		content={`https://hendrikharlichs.de/${slug}.png`}
	/>
</svelte:head>

<article use:scrollToHeadingOnClick>
	<h1>{title}</h1>

	<div>
		<small>
			<b>Published:</b>
			<time datetime={created.substring(0, 10)}>{formatDate(created)}</time>
		</small>
		{#if updated}
			<small>
				<b>Updated:</b>
				<time datetime={updated.substring(0, 10)}>{formatDate(updated)}</time>
			</small>
		{/if}
	</div>

	<svelte:component this={content} />
</article>

<style lang="scss">
	h1 {
		margin-bottom: 0.5rem;

		@include for(tablet-and-up) {
			margin-bottom: 1rem;
		}
	}

	div {
		display: inline-block;
		margin-bottom: 0.5rem;
		padding-top: 0.75rem;
		position: relative;
		z-index: -1;

		@include for(tablet-and-up) {
			margin-bottom: 1rem;
			padding-top: 1.25rem;
		}

		@media print {
			padding-top: 0.75rem;
		}

		&::before {
			@include no-print();
			background-color: var(--color--page-accent);
			content: '';
			height: 0.125rem;
			left: 0;
			position: absolute;
			right: 0;
			top: 0;
		}

		small {
			display: block;
		}
	}
</style>
