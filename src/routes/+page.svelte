<script lang="ts">
	import { resolve } from '$app/paths';
	import StarBackground from '$lib/components/star-background.svelte';
</script>

<StarBackground title="BMSW" />
<div class="absolute top-0 right-0 bottom-0 left-0 overflow-hidden">
	<div class="card-cointainer flex h-full w-full items-center justify-center gap-36">
		<a href={resolve('/home')}>
			<div class="card">
				<p class="heading">The New App</p>
				<p>BMSW</p>
			</div>
		</a>
		<a href={resolve('/online')}>
			<div class="card">
				<p class="heading">The Legacy App</p>
				<p>BMSW</p>
			</div>
		</a>
	</div>
</div>

<style>
	@keyframes introFadeUp {
		0% {
			opacity: 0;
			transform: translateY(30px);
		}
		100% {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.card-cointainer {
		opacity: 0;
		transform: translateY(30px);
		animation: introFadeUp 1.2s ease-out forwards;
	}

	.card {
		position: relative;
		width: 190px;
		height: 254px;
		background-color: #000;
		display: flex;
		flex-direction: column;
		justify-content: end;
		padding: 12px;
		gap: 12px;
		border-radius: 8px;
		cursor: pointer;
		color: white;
	}

	.card::before {
		content: '';
		position: absolute;
		inset: 0;
		left: -5px;
		margin: auto;
		width: 200px;
		height: 264px;
		border-radius: 10px;
		background: linear-gradient(-45deg, #e81cff 0%, #40c9ff 100%);
		z-index: -10;
		pointer-events: none;
		transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	}

	.card::after {
		content: '';
		z-index: -1;
		position: absolute;
		inset: 0;
		background: linear-gradient(-45deg, #fc00ff 0%, #00dbde 100%);
		transform: translate3d(0, 0, 0) scale(0.95);
		filter: blur(20px);
	}

	.heading {
		font-size: 20px;
		text-transform: capitalize;
		font-weight: 700;
	}

	.card p:not(.heading) {
		font-size: 14px;
	}

	.card p:last-child {
		color: #e81cff;
		font-weight: 600;
	}

	.card:hover::after {
		filter: blur(30px);
	}

	.card:hover::before {
		transform: rotate(-90deg) scaleX(1.34) scaleY(0.77);
	}
</style>
