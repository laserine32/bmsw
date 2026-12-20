<script lang="ts">
	import ArtistCard from '$lib/components/artist-card.svelte';
	import Pagination from '$lib/components/paginations/pagination.svelte';
	import SkeletonsArtists from '$lib/components/skeletons/skeletons-artists.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="flex items-center justify-between gap-4">
	<h1 class="text-2xl font-bold">MSVPH | Artists</h1>
</div>
{#await data.streamed.artistsPromise}
	<div class="my-8 grid grid-cols-2 gap-8 md:grid-cols-8 md:gap-8">
		<SkeletonsArtists />
	</div>
{:then artists}
	<div class="my-8 grid grid-cols-2 gap-8 md:grid-cols-8 md:gap-8">
		{#each artists as artist (artist.id)}
			<ArtistCard data={artist} />
		{/each}
	</div>
{:catch error}
	<div class="rounded-lg bg-red-100 p-4 text-red-700">
		<p>Gagal memuat data Artists: {error.message}</p>
	</div>
{/await}
{#await data.streamed.totalPagePromise then totalPage}
	<div class="mx-auto my-28 text-center">
		<Pagination totalPages={totalPage} />
	</div>
{/await}
