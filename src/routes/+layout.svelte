<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.ico';
	import { page } from '$app/state';

	let { children } = $props();

	let pageTitle = $derived(page.data.title);
	let finalTitle = $derived(pageTitle ? `${pageTitle} | BMSW` : 'BMSW');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{finalTitle}</title>
</svelte:head>

{@render children()}
