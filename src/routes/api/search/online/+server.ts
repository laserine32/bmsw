import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getMsvphSearch, type MsvphType } from '$lib/server/db/query/msvph';

export const GET: RequestHandler = async ({ url }) => {
	const query = url.searchParams.get('q')?.trim() ?? '';
	if (query.length < 2) {
		return json({ data: [], query, message: 'Query must be at least 2 characters long' });
	}

	try {
		const data: MsvphType[] = await getMsvphSearch(query);
		return json({ data, query, total: data.length });
	} catch (e) {
		console.error('[search] error:', e);
		return json({ data: [], query, error: 'Internal server error' }, { status: 500 });
	}
};
