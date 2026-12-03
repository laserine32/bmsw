<script lang="ts">
	interface Props {
		rating: number;
		max?: number;
		count?: number;
		showScore?: boolean;
	}

	let { rating, max = 5, count, showScore = true }: Props = $props();

	let clampedRating = $derived(Math.min(Math.max(rating, 0), max));

	// Computes fill percentage (0 to 100) for each star index
	let starFills = $derived(
		Array.from({ length: max }, (_, i) => {
			const diff = clampedRating - i;
			if (diff >= 1) return 100;
			if (diff <= 0) return 0;
			return Math.round(diff * 100);
		})
	);

	const starPath =
		'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z';
</script>

<div
	class="inline-flex items-center gap-1.5 sm:gap-2"
	role="img"
	aria-label="Rated {clampedRating} out of {max} stars"
>
	<!-- Stars -->
	<div class="flex items-center gap-0.5 sm:gap-1">
		{#each starFills as fill, i (i)}
			<div class="relative h-4 w-4 shrink-0 sm:h-5 sm:w-5 md:h-6 md:w-6">
				<!-- Empty Background Star -->
				<svg
					class="h-full w-full text-slate-200 dark:text-slate-700"
					viewBox="0 0 20 20"
					fill="currentColor"
					aria-hidden="true"
				>
					<path d={starPath} />
				</svg>

				<!-- Filled Overlay Star (clipped to exact percentage) -->
				{#if fill > 0}
					<div class="absolute inset-0 overflow-hidden" style:width="{fill}%">
						<svg
							class="h-4 w-4 text-amber-400 sm:h-5 sm:w-5 md:h-6 md:w-6"
							viewBox="0 0 20 20"
							fill="currentColor"
							aria-hidden="true"
						>
							<path d={starPath} />
						</svg>
					</div>
				{/if}
			</div>
		{/each}
	</div>

	<!-- Optional Numeric Score & Review Count -->
	{#if showScore}
		<span class="text-xs font-semibold text-slate-800 sm:text-sm dark:text-slate-200">
			{clampedRating.toFixed(1)}
		</span>
	{/if}

	{#if count !== undefined}
		<span class="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
			({count.toLocaleString()})
		</span>
	{/if}
</div>
