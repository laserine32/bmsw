import { getArtistsTotalPage } from '$lib/server/db/query/artists';
import { getArtistsPagin } from '$lib/server/db/query/artists';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const currentPage = Number(url.searchParams.get('page')) || 1;
	return {
		current_page: currentPage,
		title: 'Artists',
		streamed: {
			artistsPromise: getArtistsPagin(currentPage),
			totalPagePromise: getArtistsTotalPage()
		}
	};
};
