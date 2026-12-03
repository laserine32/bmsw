<script lang="ts">
	import { resolve } from '$app/paths';
	import PyramidLoader from '$lib/components/pyramid-loader.svelte';
	import StarBackground from '$lib/components/star-background.svelte';
	import { isMobile } from '$lib/utils';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	onMount(() => {
		data.redirectUrl.then((url) => {
			window.location.replace(url);
		});
	});
</script>

<svelte:head>
	<title>Redirecting...</title>
</svelte:head>

<StarBackground title="Redirecting" />

<div class="flex h-screen w-full items-center justify-center gap-28">
	{#if isMobile()}
		<PyramidLoader />
	{:else}
		<PyramidLoader variant="secondary" />
		<PyramidLoader />
		<PyramidLoader variant="tertiary" />
	{/if}
</div>
<a
	href={resolve('/')}
	class="group mt-10 flex items-center justify-center gap-1 rounded-full bg-white px-7 py-2.5 font-medium text-gray-800 transition-all hover:bg-gray-200 active:scale-95"
>
	Go back home
</a>
