<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { cn, generatePagination, isMobile, type paginationGenerated } from '$lib/utils';
	import PaginationArrow from './pagination-arrow.svelte';
	import FixedPaginationArrow from './fixed-pagination-arrow.svelte';

	interface PaginationProps {
		totalPages: number;
	}
	type Position = 'first' | 'middle' | 'last' | 'single' | undefined;

	const { totalPages }: PaginationProps = $props();
	let pathname: string = $derived(page.url.pathname);
	let currentPage: number = $derived(Number(page.url.searchParams.get('page')) || 1);
	let createPageURL = (pageNumber: number): string => {
		const params: URLSearchParams = new SvelteURLSearchParams(page.url.searchParams);
		params.set('page', pageNumber.toString());
		return `${pathname}?${params.toString()}`;
	};
	const allPages: paginationGenerated = $derived(generatePagination(currentPage, totalPages));

	const getPosition = (page: number | string, index: number): Position => {
		if (index === 0) return 'first';
		if (index === allPages.length - 1) return 'last';
		if (allPages.length === 1) return 'single';
		if (page === '...') return 'middle';
		return undefined;
	};

	let isSticky = $state(false);
	let sentinel: Element;

	$effect(() => {
		if (!sentinel) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				isSticky = !entry.isIntersecting;
			},
			{
				rootMargin: '-1px 0px 0px 0px',
				threshold: 0
			}
		);

		observer.observe(sentinel);
		return () => observer.disconnect();
	});

	let showFixedPagination = $derived(isSticky && isMobile());
</script>

<div bind:this={sentinel} class="invisible h-px" aria-hidden="true"></div>

{#if showFixedPagination}
	<div class="fixed right-0 bottom-0 left-0 z-10 grid grid-cols-2 transition-shadow duration-200">
		<FixedPaginationArrow
			direction="left"
			href={createPageURL(currentPage - 1)}
			isDisabled={currentPage <= 1}
		/>
		<FixedPaginationArrow
			direction="right"
			href={createPageURL(currentPage + 1)}
			isDisabled={currentPage >= totalPages}
		/>
	</div>
{/if}

<div class="inline-flex">
	<PaginationArrow
		direction="left"
		href={createPageURL(currentPage - 1)}
		isDisabled={currentPage <= 1}
	/>
	<div class="flex -space-x-px">
		{#each allPages as page, idx (`${idx}${page}`)}
			{@const isActive = currentPage == page}
			{@const position = getPosition(page, idx)}
			{@const className = cn(
				'linking flex size-10 items-center justify-center text-sm border border-dialect',
				{
					'rounded-l-sm': position === 'first' || position === 'single',
					'rounded-r-sm': position === 'last' || position === 'single',
					'z-10 bg-primary text-primary-foreground boder-border': isActive,
					'hover:bg-primary hover:text-primary-foreground': !isActive && position !== 'middle',
					'text-secondary-foreground pointer-events-none': position === 'middle'
				}
			)}
			{#if isActive && position === 'middle'}
				<div class={className}>{page}</div>
			{:else}
				{@const phref = createPageURL(Number(page))}
				<a href={resolve(phref as '/')} class={className}>{page}</a>
			{/if}
		{/each}
	</div>
	<PaginationArrow
		direction="right"
		href={createPageURL(currentPage + 1)}
		isDisabled={currentPage >= totalPages}
	/>
</div>
