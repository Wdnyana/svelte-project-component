/** Imports the load function from hooks.server.ts. */
export async function load({ locals }) {
	return {
		theme: locals.theme
	};
}
