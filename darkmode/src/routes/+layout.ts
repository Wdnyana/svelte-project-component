/** Forwards the theme data that has been loaded from the server's load function. */
export async function load({ data }) {
	return {
		...data
	};
}
