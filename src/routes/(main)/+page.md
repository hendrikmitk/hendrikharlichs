<script>
	import { siteTitle } from '#lib/config.ts';
	import { description, homeStructuredData } from '#lib/data/index.ts';
	import { serializeJsonLd } from '#lib/utils/index.ts';
</script>

<svelte:head>

<title>Home | { siteTitle }</title>
<meta name="description" content={description} />
<meta property="og:type" content="website" />
<meta property="og:title" content="Home | { siteTitle }" />
<meta property="og:description" content={description} />
<meta property="og:image" content="https://hendrikharlichs.de/share.png" />
<meta name="twitter:title" content="Home | { siteTitle }" />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content="https://hendrikharlichs.de/share.png" />
{@html serializeJsonLd(homeStructuredData)}
</svelte:head>

# Hi, I am Hendrik Harlichs.

I am a **Software Developer** from Hamburg, Germany, currently working at <a href="https://www.awork.com/" target="_blank" rel="external noopener noreferrer">awork</a> as a Product Engineer. I take product features from the first idea to production across frontend and backend, working closely with product, design, and stakeholders to build thoughtful, value-added features within a modern Angular application.

I have been a project manager, product owner, online editor, and even a car mechanic. That mix helps me connect product, design, and engineering. Still, solving real-world problems while building useful, value-added web applications is what I enjoy the most!

I graduated from the Full-Stack Web Development program at the <a href="https://hamburgcodingschool.com/" target="_blank" rel="external noopener noreferrer">Hamburg Coding School</a> and consider myself a life-long learner. On my <a href="/notes">blog</a> I share my experiences and deal with tech topics.

## Contact

Do you have feedback or questions? Contact me by <a href="mailto:hi@hendrikharlichs.de" target="_blank" rel="external noopener noreferrer">email</a>, drop me a line on <a href="https://mas.to/@hendrik" target="_blank" rel="external me noopener noreferrer">Mastodon</a> or hit me up on <a href="https://www.linkedin.com/in/hendrikharlichs" target="_blank" rel="external noopener noreferrer">LinkedIn</a>. I am always up for a chat and look forward to engaging with the community.
