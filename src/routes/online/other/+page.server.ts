import { getGenres, getLabels, getMakers, getSeries } from '$lib/server/db/query/other';
import { getDirectors } from '$lib/server/db/query/other';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		title: 'Other',
		streamed: {
			directorsPromise: getDirectors(),
			genresPromise: getGenres(),
			labelsPromise: getLabels(),
			makersPromise: getMakers(),
			seriesPromise: getSeries()
		}
	};
};
