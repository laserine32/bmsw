import { getHistoryTotalPage } from '$lib/server/db/query/history';
import { getHistoryPagin } from '$lib/server/db/query/history';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const currentPage = Number(url.searchParams.get('page')) || 1;
	return {
		current_page: currentPage,
		title: 'History',
		streamed: {
			historyPromise: getHistoryPagin(currentPage),
			totalPagePromise: getHistoryTotalPage()
		}
	};
};
