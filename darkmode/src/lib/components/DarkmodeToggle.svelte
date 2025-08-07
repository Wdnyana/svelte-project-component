<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { Sun, Moon } from '@lucide/svelte';

	function toggleTheme() {
		$theme = $theme === 'dark' ? 'light' : 'dark';
	}
</script>

<button
	onclick={toggleTheme}
	class="cursor-pointer rounded-full border border-dark p-3 dark:border-light"
>
	{#if $theme === 'dark'}
		<Moon class="h-5 w-5 lg:h-6 lg:w-6" />
	{:else}
		<Sun class="h-5 w-5 lg:h-6 lg:w-6" />
	{/if}
</button>
