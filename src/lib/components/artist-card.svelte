<script lang="ts">
	import type { ArtistType } from '$lib/server/db/query/artists';
	import LazyImage from './lazy-image.svelte';
	import { resolve } from '$app/paths';

	let { data }: { data: ArtistType } = $props();
	// let description = $derived(data.description?.replace(data.title!, ''));
	// let hrefurl = $derived(data.type === 'ADT' ? `/redirect?msvph=${data.id}` : data.url);
	// let datelocal = $derived(isForHistory ? data.date : formatDateToLocal(data.date));
</script>

<div class="group">
	<a href={resolve(`/online/artists/${data.id}` as '/')} aria-label={data.name}>
		<div
			class="mx-auto mb-2 flex aspect-square w-3/4 items-center justify-center overflow-hidden rounded-full bg-muted"
		>
			{#if data.imageUrl != ''}
				<div class="h-full w-full">
					<LazyImage
						alt={`${data.name} ~ ${data.imageUrl}`}
						className="h-full w-full object-cover object-center transition-transform duration-300 ease-in-out group-hover:scale-130"
						src={data.imageUrl!}
						fallback={`https://external-content.duckduckgo.com/iu/?u=${data.imageUrl!}`}
					/>
				</div>
			{:else}
				<svg
					viewBox="0 0 16 20"
					fill="currentColor"
					xmlns="http://www.w3.org/2000/svg"
					aria-hidden="true"
					class="h-10 w-10 text-gray-200 dark:text-gray-600"
				>
					<path
						d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM10.5 6a1.5 1.5 0 1 1 0 2.999A1.5 1.5 0 0 1 10.5 6Zm2.221 10.515a1 1 0 0 1-.858.485h-8a1 1 0 0 1-.9-1.43L5.6 10.039a.978.978 0 0 1 .936-.57 1 1 0 0 1 .9.632l1.181 2.981.541-1a.945.945 0 0 1 .883-.522 1 1 0 0 1 .879.529l1.832 3.438a1 1 0 0 1-.031.988Z"
					></path>
					<path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z"></path>
				</svg>
			{/if}
		</div>
	</a>
	<div class="w-full text-center">
		<a href={resolve(`/online/artists/${data.id}` as '/')} aria-label={data.name}>
			<h4 class="truncate text-center text-xs hover:underline md:text-sm">
				{data.name}
			</h4>
		</a>
		{#if data.description != ''}
			{@const descs = data.description?.split(' ~ ')}
			{#each descs as desc, idx (`${idx}${desc}`)}
				<p class="truncate text-center text-xxs text-foreground/50 md:text-xs">
					{desc}
				</p>
			{/each}
		{/if}
		<p class="truncate text-center text-xs text-foreground/50 md:text-xs">
			<span class="font-black">{data.dataCount}</span> Bookmark
		</p>
		<a
			target="_blank"
			class="truncate text-center text-xxs text-foreground/50 hover:underline md:text-xs"
			href={data.link}
			rel="external"
		>
			Visit
		</a>
	</div>
</div>
