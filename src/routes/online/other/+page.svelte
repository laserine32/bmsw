<script lang="ts">
	import { resolve } from '$app/paths';
	import Accordion from '$lib/components/accordion.svelte';
	import type { PageProps } from './$types';

	type BadgeType = {
		id: string;
		link: string;
		name: string | null;
		dataCount: number | null;
		createdAt: string;
	};

	let { data }: PageProps = $props();
</script>

<div class="flex items-center justify-between gap-4">
	<h1 class="text-2xl font-bold">MSVPH | Other</h1>
</div>

{#snippet itemBadge(src: string, data: BadgeType[])}
	<div class="flex flex-wrap gap-2">
		{#each data as item, idx (`${idx}${item.id}`)}
			<a
				class="group/button [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-primary bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
				href={resolve(`/online/other/${src}/${item.id}` as `/`)}
			>
				{item.name}
				<span class="rounded-full bg-white px-2 text-primary">{item.dataCount}</span>
			</a>
		{/each}
	</div>
{/snippet}

<div class="flex flex-col gap-4 p-8">
	<Accordion title="Genres">
		{#snippet content()}
			{#await data.streamed.genresPromise then genres}
				{@render itemBadge('genres', genres)}
			{/await}
		{/snippet}
	</Accordion>

	<Accordion title="Directors">
		{#snippet content()}
			{#await data.streamed.directorsPromise then directors}
				{@render itemBadge('directors', directors)}
			{/await}
		{/snippet}
	</Accordion>

	<Accordion title="Labels">
		{#snippet content()}
			{#await data.streamed.labelsPromise then labels}
				{@render itemBadge('labels', labels)}
			{/await}
		{/snippet}
	</Accordion>

	<Accordion title="Makers">
		{#snippet content()}
			{#await data.streamed.makersPromise then makers}
				{@render itemBadge('makers', makers)}
			{/await}
		{/snippet}
	</Accordion>

	<Accordion title="Series">
		{#snippet content()}
			{#await data.streamed.seriesPromise then series}
				{@render itemBadge('series', series)}
			{/await}
		{/snippet}
	</Accordion>
</div>
