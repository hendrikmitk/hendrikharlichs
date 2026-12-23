<script>
	import { navItems } from '#lib/config.ts';
	import { isMenuOpen } from '#lib/store.ts';
	import { closeMenuIfOpen, removeScrollLock } from '#lib/utils/index.ts';
	import Hamburger from '#lib/components/Hamburger.svelte';
	import HeaderLink from '#lib/components/HeaderLink.svelte';
	import HeaderLogo from '#lib/components/HeaderLogo.svelte';

	const handleWindowResize = () => {
		if ($isMenuOpen && window.innerWidth > 688) {
			isMenuOpen.set(false);
			removeScrollLock();
		}
	};

	const handleLinkClick = () => {
		closeMenuIfOpen();
		removeScrollLock();
	};
</script>

<svelte:window on:resize={handleWindowResize} />

<header class:expanded={$isMenuOpen}>
	<div class="menu-panel top"></div>
	<div class="menu-panel bottom"></div>
	<nav>
		<a href="/" on:click={handleLinkClick} title="Logo">
			<HeaderLogo />
		</a>
		<ul class:open={$isMenuOpen}>
			{#each navItems as navItem}
				<HeaderLink href={navItem.route}>
					{navItem.title}
				</HeaderLink>
			{/each}
		</ul>
	</nav>
	<Hamburger />
</header>

<style lang="scss">
	header {
		@include no-print();
		background-color: var(--color--header-background);

		@include for(phone-only) {
			padding: 1.25rem 0;
			position: sticky;
			top: 0;
			z-index: 3;

			/*
			 * Safari 26+ colors its bars from the fixed or sticky elements at the
			 * viewport edges, not from the theme-color meta tag. It skips
			 * pseudo-elements and ignores clip-path, so the panels are real
			 * elements that cover only their own part of the screen.
			 * See https://bugs.webkit.org/show_bug.cgi?id=301756
			 */
			.menu-panel {
				position: fixed;
				transition: all 0.2s ease-in;
				visibility: hidden; // Removes the color from the Safari bars
				z-index: 1;

				&.top {
					background-color: var(--color--mobile-header-background-top);
					clip-path: polygon(0 0, 100% 0, 100% calc(65% / 0.75), 0 100%);
					inset: 0 0 25%;
					transform: translateY(-100%);
				}

				&.bottom {
					background-color: var(--color--mobile-header-background-bottom);
					clip-path: polygon(0 calc(10% / 0.35), 100% 0, 100% 100%, 0 100%);
					inset: 65% 0 0;
					transform: translateY(100%);
				}
			}

			&.expanded .menu-panel {
				transform: translateY(0);
				transition: all 0.3s ease-in-out;
				visibility: visible;
			}
		}

		@include for(tablet-and-up) {
			color: var(--color--header-text);
			padding: 1rem 0;
		}

		nav {
			align-items: center;
			display: flex;
			justify-content: space-between;
			margin: 0 1rem;

			@include for(tablet-and-up) {
				margin: 0 auto;
				max-width: 46rem;
			}

			ul {
				display: none;

				&.open {
					align-items: center;
					display: flex;
					flex-direction: column;
					gap: 2.5rem;
					inset: 0;
					margin-top: 10rem;
					position: fixed;
					z-index: 1;
				}

				@include for(tablet-and-up) {
					align-items: center;
					display: flex;
					flex-direction: row;
					gap: 2rem;
				}
			}
		}
	}
</style>
