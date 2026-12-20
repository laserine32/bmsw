import { gerMsvphArtist, getArtist } from '$lib/server/db/query/artists';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const id = params.id;
	const artist = await getArtist(id);
	if (!artist) {
		error(404, 'Not found');
	}
	return {
		title: artist.name,
		streamed: {
			bookmarkPromise: gerMsvphArtist(id)
		}
	};
};
