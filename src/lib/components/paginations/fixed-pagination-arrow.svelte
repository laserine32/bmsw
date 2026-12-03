<script lang="ts">
	import { resolve } from '$app/paths';
	import { cn } from '$lib/utils';
	import ChevronDoubleLeftIcon from '../icons/ChevronDoubleLeftIcon.svelte';
	import ChevronDoubleRightIcon from '../icons/ChevronDoubleRightIcon.svelte';

	interface PaginationArrowProps {
		href: string;
		direction: 'left' | 'right';
		isDisabled: boolean;
	}
	const { href, direction, isDisabled }: PaginationArrowProps = $props();

	let className = $derived(
		cn(
			'linking flex h-10 w-full items-center justify-center text-sm border border-dialect bg-primary',
			{
				'pointer-events-none text-muted-foreground': isDisabled,
				'hover:bg-primary hover:text-primary-foreground': !isDisabled,
				'rounded-l-lg': direction === 'left',
				'rounded-r-lg': direction === 'right'
			}
		)
	);
	let PageIcon = $derived(direction == 'left' ? ChevronDoubleLeftIcon : ChevronDoubleRightIcon);
</script>

{#if isDisabled}
	<div class={className}><PageIcon /></div>
{:else}
	<a href={resolve(href as '/')} class={className}><PageIcon /></a>
{/if}
