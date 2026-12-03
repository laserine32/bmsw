<script lang="ts">
	import BookmarkCard from '$lib/components/bookmark-card.svelte';
	import MagnifyingGlassIcon from '$lib/components/icons/MagnifyingGlassIcon.svelte';
	import PyramidLoader from '$lib/components/pyramid-loader.svelte';
	import SkeletonsMainPage from '$lib/components/skeletons/skeletons-main-page.svelte';
	import type { MsvphType } from '$lib/server/db/query/msvph';
	import { isMobile } from '$lib/utils';

	const debounceMs = 3000;
	let ism = $derived(isMobile());
	let query = $state('');
	let results = $state<MsvphType[]>([]);
	let loading = $state(false);
	let error = $state<string | null>(null);
	let hasSearched = $state(false);

	$effect(() => {
		const currentQuery = query;
		const controller = new AbortController();

		if (!currentQuery.trim()) {
			results = [];
			loading = false;
			error = null;
			hasSearched = false;
			return;
		}

		const timer = setTimeout(async () => {
			loading = true;
			error = null;
			hasSearched = true;

			try {
				const res = await fetch(`/api/search/online?q=${encodeURIComponent(currentQuery)}`, {
					signal: controller.signal
				});

				const body = await res.json();

				if (!res.ok) {
					throw new Error(body.error ?? `HTTP ${res.status}`);
				}

				results = body.data ?? [];
				// onSearch?.(currentQuery);
			} catch (e) {
				if (e instanceof DOMException && e.name === 'AbortError') return;
				error = e instanceof Error ? e.message : 'Gagal mengambil data';
				results = [];
			} finally {
				loading = false;
			}
		}, debounceMs);

		return () => {
			clearTimeout(timer);
			controller.abort(); // batalkan fetch yang sedang jalan
		};
	});
</script>

<div class="mb-8 flex items-center justify-between gap-4">
	<h1 class="text-2xl font-bold">Search</h1>
</div>
<div class="flex rounded border border-zinc-700 bg-zinc-800 text-sm text-white shadow">
	<div aria-disabled="true" class="grid w-10 place-content-center">
		<MagnifyingGlassIcon />
	</div>
	<input
		type="search"
		spellCheck="false"
		name="text-search"
		class="w-full rounded-r bg-transparent py-1.5 transition-all outline-none placeholder:text-zinc-400"
		placeholder="Search..."
		bind:value={query}
	/>
</div>

{#if loading}
	<div class="my-8 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6">
		<SkeletonsMainPage />
	</div>
{:else if error}
	<div class="px-2 py-4 md:px-10">
		<div class="flex flex-col items-center justify-center py-20 text-sm max-md:px-4">
			<h1
				class="bg-linear-to-r from-white to-gray-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
			>
				Something went wrong!
			</h1>
			<div class="my-5 h-px w-80 rounded bg-linear-to-r from-gray-400 to-gray-800 md:my-7"></div>
			<p class="max-w-lg text-center text-gray-400 md:text-xl">
				Error: {error}
			</p>
		</div>
	</div>
{:else if hasSearched && results.length === 0}
	<div class="px-2 py-4 md:px-10">
		<div class="flex flex-col items-center justify-center py-20 text-sm max-md:px-4">
			<h1
				class="bg-linear-to-r from-white to-gray-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
			>
				404 Not Found
			</h1>
			<div class="my-5 h-px w-80 rounded bg-linear-to-r from-gray-400 to-gray-800 md:my-7"></div>
			<p class="max-w-lg text-center text-gray-400 md:text-xl">
				The bookmark you are looking for does not exist.
			</p>
		</div>
	</div>
{:else if results.length > 0}
	<div class="my-8 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6">
		{#each results as bookmark (bookmark.id)}
			<BookmarkCard data={bookmark} />
		{/each}
	</div>
{:else}
	<div class="flex h-[40vh] w-full items-center justify-center gap-28">
		{#if ism}
			<PyramidLoader />
		{:else}
			<PyramidLoader variant="secondary" />
			<PyramidLoader />
			<PyramidLoader variant="tertiary" />
		{/if}
	</div>
{/if}
