// A guard that detects whether the code is running on the client or the server. It evaluates to true on the client side and false on the server side.
import { browser } from '$app/environment';

// writable store
import { writable } from 'svelte/store';

export type Theme = 'dark' | 'light';

// On the initial page load, this variable checks if it's running in the browser. If true and localStorage contains a value (e.g., theme: 'dark'), that value will be used. If either of these checks fails (such as on a user's first visit), the theme will be set to a default value, which could be 'dark' or 'light'.
const initialTheme: Theme = (browser && (localStorage.getItem('theme') as Theme)) || 'dark';

// Creates a store, which is a reactive object. Its purpose is to hold a value and serve as the foundation for automatically notifying Svelte whenever that value changes.
export const theme = writable<Theme>(initialTheme);

if (browser) {
	// Whenever this persistent state changes (e.g., when the dark mode toggle button is clicked), it updates localStorage with the new value.
	theme.subscribe((value) => {
		localStorage.setItem('theme', value);
	});
}
