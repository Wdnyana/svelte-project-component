import { type Handle } from '@sveltejs/kit';

/* 
The function below is responsible for checking if a cookie named 'theme' exists to determine if the user has previously set a theme. If not, it defaults to 'dark'. Next, event.locals stores the validated theme, and finally, it injects the data-theme attribute into the HTML element with the value of the currentTheme.
*/
export const handle: Handle = async ({ event, resolve }) => {
	const theme = event.cookies.get('theme');

	const currentTheme = theme === 'dark' || theme === 'light' ? theme : 'dark';

	event.locals.theme = currentTheme;

	const res = await resolve(event, {
		transformPageChunk: ({ html }) => {
			return html.replace('data-theme=""', `data-theme="${currentTheme}"`);
		}
	});

	return res;
};
