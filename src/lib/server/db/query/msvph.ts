import { count, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { msvph } from '../schema';
import { db } from '..';

const ITEMS_PER_PAGE = 102;

export type MsvphType = typeof msvph.$inferSelect;

async function getMsvphSearchBase(search: string, opts: { limit?: number; offset?: number } = {}) {
	try {
		const where = search
			? or(
					ilike(msvph.title, `%${search}%`),
					ilike(msvph.siteName, `%${search}%`),
					ilike(msvph.description, `%${search}%`),
					ilike(msvph.url, `%${search}%`)
				)
			: undefined;

		const q = db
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
			.from(msvph)
			.where(where)
			.orderBy(desc(msvph.date));

		return opts.limit !== undefined ? await q.limit(opts.limit).offset(opts.offset ?? 0) : await q;
	} catch (error) {
		console.error('[getMsvphSearchBase]', error);
		throw error;
	}
}

export const getMsvphSearchPagin = async (search: string, page: number = 1) => {
	try {
		const offset = (page - 1) * ITEMS_PER_PAGE;
		return getMsvphSearchBase(search, { limit: ITEMS_PER_PAGE, offset });
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getMsvphSearch = async (search: string) => {
	try {
		return getMsvphSearchBase(search);
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export type MsvphSearchPagin = Awaited<ReturnType<typeof getMsvphSearchPagin>>;

export const getMsvphTotalPage = async (search: string): Promise<number> => {
	const where = search
		? or(
				ilike(msvph.title, `%${search}%`),
				ilike(msvph.siteName, `%${search}%`),
				ilike(msvph.description, `%${search}%`),
				ilike(msvph.url, `%${search}%`)
			)
		: undefined;
	const result = await db.select({ total: count() }).from(msvph).where(where);
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getSiteName = async () => {
	try {
		const data = await db.select({ data: msvph.siteName }).from(msvph).groupBy(msvph.siteName);
		return data.map((e) => e.data);
	} catch (error) {
		console.error(error);
		return null;
	}
};

export const getMSPHImage = async (id: string) => {
	try {
		const [{ gambar }] = await db
			.select({ gambar: msvph.image })
			.from(msvph)
			.where(eq(msvph.id, id))
			.limit(1);
		return gambar;
	} catch (error) {
		console.error(error);
		return null;
	}
};

export const getTagMsvphSearchPagin = async (search: string, page: number = 1) => {
	try {
		const offset = (page - 1) * ITEMS_PER_PAGE;
		const where = search ? eq(sql`lower(${msvph.siteName})`, search.toLowerCase()) : undefined;
		return await db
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
			.from(msvph)
			.where(where)
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getTagMsvphTotalPage = async (search: string): Promise<number> => {
	const where = search ? eq(msvph.siteName, search) : undefined;
	const result = await db.select({ total: count() }).from(msvph).where(where);
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getRandomMsvph = async () => {
	try {
		return await db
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
			.from(msvph)
			.orderBy(sql`RANDOM()`)
			.limit(ITEMS_PER_PAGE);
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getMsvph = async (id: string | null) => {
	if (typeof id !== `string`) return null;
	try {
		const [data] = await db
			.select({
				id: msvph.id,
				url: msvph.url
			})
			.from(msvph)
			.where(eq(msvph.id, id))
			.limit(1);
		return data;
	} catch (error) {
		console.error(error);
		return null;
	}
};

export const getFavMsvph = async (page: number = 1) => {
	try {
		const offset = (page - 1) * ITEMS_PER_PAGE;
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
			.from(msvph)
			.orderBy(desc(msvph.finalRating))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);

		return data;
	} catch (error) {
		console.error(error);
		return null;
	}
};
