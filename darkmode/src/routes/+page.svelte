<script lang="ts">
	const text = [
		{
			subTitle:
				'<p>This system provides a seamless user experience by intelligently dividing the tasks.</p></br>'
		},
		{
			captionClient:
				"<p><strong>On the client side</strong>, every click on the theme button will instantly and reactively update the UI via a Svelte Store. The user's choice is also automatically saved to LocalStorage and a cookie.</p></br>"
		},
		{
			captionServer:
				'<p><strong>On the server side</strong>, to prevent a visual flash (often called FOUC - Flash of Unstyled Content) when the page loads, the hook reads the cookie and injects the correct theme directly into the HTML. As a result, the browser receives a pre-rendered page, ensuring a consistent and professional appearance from the very first moment.</p></br>'
		}
	];

	const mappingText = text.map((item) => {
		const [key, value] = Object.entries(item)[0];
		return {
			id: key,
			desc: value
		};
	});
</script>

<div class="w-full">
	<h1 class="mb-10">Darkmode using SvelteKit + Tailwind CSS</h1>

	{#each mappingText as txt}
		<div class="lg:3/4 mx-auto md:w-[80%]">
			{@html txt.desc}
		</div>
	{/each}
</div>
