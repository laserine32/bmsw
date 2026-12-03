import { getMsvph } from '$lib/server/db/query/msvph';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { addHistory, recalculateRatings } from '$lib/server/db/query/history';
import { sleep } from '$lib/utils';

export const load: PageServerLoad = async ({ url }) => {
	const msvphId = url.searchParams.get('msvph');
	if (msvphId === null) throw error(400, 'parameters required');
	const bookmarkData = await getMsvph(msvphId);
	if (!bookmarkData) throw error(404, 'page not found');

	const processRedirect = async () => {
		await addHistory(bookmarkData.id);
		await sleep(1000);
		await recalculateRatings();
		return bookmarkData.url;
	};

	return {
		redirectUrl: processRedirect()
	};
};
