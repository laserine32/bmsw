<script lang="ts">
	import Navbar from '$lib/components/navbar.svelte';
	import LoadingBar from '$lib/components/loading-bar.svelte';

	let { children } = $props();
</script>

<div class="flex min-h-full flex-col">
	<LoadingBar />
	<Navbar navType="online" />
	<div class="px-2 py-4 pb-40 md:px-10">
		{@render children()}
	</div>
	<!-- toaster -->
</div>
