<script lang="ts">
	type variantType = 'primary' | 'secondary' | 'tertiary';
	let { variant = 'primary' }: { variant?: variantType } = $props();
	const randomDelay = `-${(Math.random() * 4).toFixed(2)}s`;
</script>

<div class="pyramid-loader">
	<div class="wrapper" style:--delay={randomDelay}>
		<span class="side side1" data-variant={variant}></span>
		<span class="side side2" data-variant={variant}></span>
		<span class="side side3" data-variant={variant}></span>
		<span class="side side4" data-variant={variant}></span>
		<span class="side side5" data-variant={variant}></span>
		<span class="side side6" data-variant={variant}></span>
		<span class="side side7" data-variant={variant}></span>
		<span class="side side8" data-variant={variant}></span>
		<span class="shadow" data-variant={variant}></span>
	</div>
</div>

<style>
	/* From Uiverse.io by 6dem */
	.pyramid-loader {
		/* Set equal width and height to scale the loader */
		width: 100px;
		height: 100px;
		position: relative;
		display: block;
		transform-style: preserve-3d;
		transform: rotateX(-20deg);
	}

	.wrapper {
		position: relative;
		width: 100%;
		height: 100%;
		transform-style: preserve-3d;
		animation: spin 2s ease-in-out infinite;
		animation-delay: var(--delay, 0s);
	}

	@keyframes spin {
		100% {
			transform: rotateY(360deg);
		}
	}

	.pyramid-loader .wrapper .side {
		width: 100%;
		height: calc(100% * 167 / 240);
		clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		margin: auto;
		transform-origin: center top;
		/* you can choose any gradient or color you want */
	}

	.pyramid-loader .wrapper .side1 {
		transform: rotateZ(-45deg) rotateY(90deg);
	}
	.pyramid-loader .wrapper .side2 {
		transform: rotateZ(45deg) rotateY(90deg);
	}
	.pyramid-loader .wrapper .side3 {
		transform: rotateX(45deg);
	}
	.pyramid-loader .wrapper .side4 {
		transform: rotateX(-45deg);
	}
	.pyramid-loader .wrapper .side5 {
		transform: rotateZ(-45deg) rotateY(90deg) rotateX(180deg);
		top: 148%;
	}
	.pyramid-loader .wrapper .side6 {
		transform: rotateZ(45deg) rotateY(90deg) rotateX(180deg);
		top: 148%;
	}
	.pyramid-loader .wrapper .side7 {
		transform: rotateX(45deg) rotateX(180deg);
		top: 148%;
	}
	.pyramid-loader .wrapper .side8 {
		transform: rotateX(-45deg) rotateX(180deg);
		top: 148%;
	}

	.pyramid-loader .wrapper .shadow {
		width: 66%;
		height: 66%;
		position: absolute;
		top: 55%;
		left: 0;
		right: 0;
		bottom: 0;
		margin: auto;
		transform: rotateX(90deg) translateZ(-40px);
		filter: blur(20px);
	}

	.side {
		&[data-variant='primary'] {
			background: conic-gradient(from 0deg, #00ffcc, #00c896, #007e7e, #00ffcc);
		}
		&[data-variant='secondary'] {
			background: conic-gradient(from 0deg, #e0115f, #ff6f61, #e0115f, #ff6f61);
		}
		&[data-variant='tertiary'] {
			background: conic-gradient(from 0deg, #1afbf0, #da00ff, #1afbf0, #da00ff);
		}
	}

	.shadow {
		&[data-variant='primary'] {
			background: #00c896;
		}
		&[data-variant='secondary'] {
			background: #e0115f;
		}
		&[data-variant='tertiary'] {
			background: #da00ff;
		}
	}
</style>
