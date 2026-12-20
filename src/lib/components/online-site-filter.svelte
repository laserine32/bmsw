<script lang="ts">
	import { resolve } from '$app/paths';
	import { urlSafeBase64Encode } from '$lib/utils';
	import Accordion from './accordion.svelte';

	let { sites }: { sites: Array<string | null> | null } = $props();
</script>

<Accordion title="Site Name">
	{#snippet content()}
		<div class="flex flex-wrap gap-2">
			{#each sites as site, index (`${index}${site}`)}
				{@const link = `/online/tags/${urlSafeBase64Encode(site ?? '')}`}
				<a
					class="group/button [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-primary bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
					href={resolve(link as `/`)}
					>{site}
				</a>
			{/each}
		</div>
	{/snippet}
</Accordion>
