import { count, desc, eq } from 'drizzle-orm';
import { db } from '..';
import { msArtists, msMsvphArtists, msvph } from '../schema';

const ITEMS_PER_PAGE = 102;
export type ArtistType = typeof msArtists.$inferSelect;

export const getArtistsPagin = async (page: number = 1) => {
	try {
		const offset = (page - 1) * ITEMS_PER_PAGE;
		return await db
			.select()
			.from(msArtists)
			.orderBy(desc(msArtists.dataCount))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getArtistsTotalPage = async (): Promise<number> => {
	const result = await db.select({ total: count() }).from(msArtists);
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getArtist = async (id: string) => {
	const [data] = await db.select().from(msArtists).where(eq(msArtists.id, id)).limit(1);
	return data;
};

export const gerMsvphArtist = async (idArtist: string) => {
	try {
		const data = await db
			.select({
				id: msvph.id,
				url: msvph.url,
				siteName: msvph.siteName,
				title: msvph.title,
				description: msvph.description,
				type: msvph.type,
				imageUrl: msvph.imageUrl,
				image: msvph.image,
				date: msvph.date,
				finalRating: msvph.finalRating
			})
			.from(msMsvphArtists)
			.innerJoin(msvph, eq(msvph.id, msMsvphArtists.idMsvph))
			.where(eq(msMsvphArtists.idArtist, idArtist))
			.orderBy(desc(msvph.date));
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};
