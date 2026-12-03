<script lang="ts">
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import BookmarkCard from '$lib/components/bookmark-card.svelte';
	import Pagination from '$lib/components/paginations/pagination.svelte';
	import SkeletonsMainPage from '$lib/components/skeletons/skeletons-main-page.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const SCROLL_KEY = 'online-fav-page-scroll';
	// ---------- SAVE ----------
	onMount(() => {
		let raf = 0;
		const save = () => {
			const pageNum = page.url.searchParams.get('page') ?? '1';
			sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ page: pageNum, y: window.scrollY }));
		};
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(save);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(raf);
		};
	});

	// ---------- RESTORE (hanya saat reload) ----------
	onMount(() => {
		const nav = performance.getEntriesByType('navigation')[0] as
			PerformanceNavigationTiming | undefined;
		if (nav?.type !== 'reload') return;

		const raw = sessionStorage.getItem(SCROLL_KEY);
		if (!raw) return;

		let saved: { page: string; y: number };
		try {
			saved = JSON.parse(raw);
		} catch {
			return;
		}
		if (!saved?.y) return;

		const currentPage = page.url.searchParams.get('page') ?? '1';
		if (saved.page !== currentPage) return;

		// Tunggu sampai dokumen cukup tinggi (streamed content sudah render)
		const start = Date.now();
		const TIMEOUT = 4000;

		const tryScroll = () => {
			const enough = document.documentElement.scrollHeight >= saved.y + window.innerHeight;
			if (enough) {
				window.scrollTo({ top: saved.y, behavior: 'instant' as ScrollBehavior });
				return;
			}
			if (Date.now() - start > TIMEOUT) {
				// fallback: scroll sebisanya (di-clamp browser)
				window.scrollTo({ top: saved.y, behavior: 'instant' as ScrollBehavior });
				return;
			}
			requestAnimationFrame(tryScroll);
		};
		requestAnimationFrame(tryScroll);
	});
</script>

<div class="flex items-center justify-between gap-4">
	<h1 class="text-2xl font-bold">MSVPH | Favorite</h1>
</div>
{#await data.streamed.bookmarkPromise}
	<div class="my-8 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6">
		<SkeletonsMainPage />
	</div>
{:then bookmarks}
	<div class="my-8 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6">
		{#each bookmarks as bookmark (bookmark.id)}
			<BookmarkCard data={bookmark} />
		{/each}
	</div>
{:catch error}
	<div class="rounded-lg bg-red-100 p-4 text-red-700">
		<p>Gagal memuat data Bookmarks: {error.message}</p>
	</div>
{/await}
{#await data.streamed.totalPagePromise then totalPage}
	<div class="mx-auto my-28 text-center">
		<Pagination totalPages={totalPage} />
	</div>
{/await}
