import {
	gerMsvphDirector,
	gerMsvphGenre,
	gerMsvphLabel,
	gerMsvphMaker,
	gerMsvphSeries,
	getDirector,
	getDirectorsTotalPage,
	getGenre,
	getGenresTotalPage,
	getLabel,
	getLabelsTotalPage,
	getMaker,
	getMakersTotalPage,
	getSerie,
	getSeriesTotalPage
} from '$lib/server/db/query/other';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url }) => {
	const src = params.src;
	const id = params.id;
	const currentPage = Number(url.searchParams.get('page')) || 1;
	let pageTitle = 'Not Found';
	let bookmarkPromise = null;
	let totalPagePromise = null;
	if (src == 'genres') {
		const data = await getGenre(id);
		pageTitle = data.name ?? pageTitle;
		bookmarkPromise = gerMsvphGenre(id, currentPage);
		totalPagePromise = getGenresTotalPage(id);
	}
	if (src == 'directors') {
		const data = await getDirector(id);
		pageTitle = data.name ?? pageTitle;
		bookmarkPromise = gerMsvphDirector(id, currentPage);
		totalPagePromise = getDirectorsTotalPage(id);
	}
	if (src == 'labels') {
		const data = await getLabel(id);
		pageTitle = data.name ?? pageTitle;
		bookmarkPromise = gerMsvphLabel(id, currentPage);
		totalPagePromise = getLabelsTotalPage(id);
	}
	if (src == 'makers') {
		const data = await getMaker(id);
		pageTitle = data.name ?? pageTitle;
		bookmarkPromise = gerMsvphMaker(id, currentPage);
		totalPagePromise = getMakersTotalPage(id);
	}
	if (src == 'series') {
		const data = await getSerie(id);
		pageTitle = data.name ?? pageTitle;
		bookmarkPromise = gerMsvphSeries(id, currentPage);
		totalPagePromise = getSeriesTotalPage(id);
	}
	return {
		title: pageTitle,
		streamed: {
			bookmarkPromise: bookmarkPromise,
			totalPagePromise: totalPagePromise ?? 0
		}
	};
};
