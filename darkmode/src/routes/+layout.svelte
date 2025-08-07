<script lang="ts">
	import '../app.css';

	import favicon from '$lib/assets/favicon.svg';
	import type { Snippet } from 'svelte';
	import { theme, type Theme } from '$lib/stores/theme';
	import DarkmodeToggle from '$lib/components/DarkmodeToggle.svelte';
	import { browser } from '$app/environment';

	/**
   Receives the data property from the load function, which contains the value determined on the server (from the cookie).
   */
	let { children, data }: { children: Snippet; data: { theme: Theme } } = $props();

	// Used to set the initial state of the client-side Svelte store and ensure the client's store is synchronized with the server.
	theme.set(data.theme);

	/** This block of code will run every time its reactive value changes. */
	$effect(() => {
		if (browser) {
			document.documentElement.setAttribute('data-theme', $theme);
			document.cookie = `theme=${theme}; path="/"; max-age=31536000; secure; SameSite=Lax`;
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex h-screen w-full flex-col items-center justify-center px-3 text-center lg:px-7">
	<main>
		<div class="mb-10">
			<DarkmodeToggle />
		</div>

		{@render children?.()}
	</main>
</div>
