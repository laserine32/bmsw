import { getMsvph } from '$lib/server/db/query/msvph';
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { addHistory } from '$lib/server/db/query/history';

export const load: PageServerLoad = async ({ url }) => {
	const msvphId = url.searchParams.get('msvph');
	if (msvphId === null) throw error(400, 'parameters required');
	const bookmarkData = await getMsvph(msvphId);
	if (!bookmarkData) throw error(404, 'page not found');
	await addHistory(bookmarkData.id);
	throw redirect(302, bookmarkData.url);
};
