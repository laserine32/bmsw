import { desc, eq } from 'drizzle-orm';
import { db } from '..';
import { msvph, msvphHistory } from '../schema';

const ITEMS_PER_PAGE = 100;

export const getHistoryPagin = async (page: number = 1) => {
	const offset = (page - 1) * ITEMS_PER_PAGE;
	return db
		.select({
			id: msvphHistory.id,
			viewAt: msvphHistory.viewAt,
			idBookmark: msvphHistory.idBookmark,
			url: msvph.url,
			siteName: msvph.siteName,
			title: msvph.title,
			description: msvph.description,
			type: msvph.type,
			imageUrl: msvph.imageUrl,
			image: msvph.image
		})
		.from(msvphHistory)
		.leftJoin(msvph, eq(msvphHistory.idBookmark, msvph.id))
		.orderBy(desc(msvphHistory.viewAt))
		.limit(ITEMS_PER_PAGE)
		.offset(offset);
};

export const addHistory = async (id: string) => {
	try {
		await db.insert(msvphHistory).values({ idBookmark: id });
	} catch (error) {
		console.error(error);
		// return { error: "Failed to create bookmark" };
		throw error;
	}
};
