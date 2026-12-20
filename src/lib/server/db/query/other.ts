import { count, desc, eq } from 'drizzle-orm';
import { db } from '..';
import {
	msDirectors,
	msGenres,
	msLabels,
	msMakers,
	msMsvphDirector,
	msMsvphGenre,
	msMsvphLabel,
	msMsvphMaker,
	msMsvphSeries,
	msSeries,
	msvph
} from '../schema';

const ITEMS_PER_PAGE = 102;

export const getGenres = async () => {
	try {
		return await db.select().from(msGenres).orderBy(desc(msGenres.dataCount));
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getDirectors = async () => {
	try {
		return await db.select().from(msDirectors).orderBy(desc(msDirectors.dataCount));
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getLabels = async () => {
	try {
		return await db.select().from(msLabels).orderBy(desc(msLabels.dataCount));
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getMakers = async () => {
	try {
		return await db.select().from(msMakers).orderBy(desc(msMakers.dataCount));
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const getSeries = async () => {
	try {
		return await db.select().from(msSeries).orderBy(desc(msSeries.dataCount));
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const gerMsvphDirector = async (idDirector: string, page: number = 1) => {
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
			.from(msMsvphDirector)
			.innerJoin(msvph, eq(msvph.id, msMsvphDirector.idMsvph))
			.where(eq(msMsvphDirector.idDirector, idDirector))
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const gerMsvphGenre = async (idGenre: string, page: number = 1) => {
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
			.from(msMsvphGenre)
			.innerJoin(msvph, eq(msvph.id, msMsvphGenre.idMsvph))
			.where(eq(msMsvphGenre.idGenre, idGenre))
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const gerMsvphLabel = async (idLable: string, page: number = 1) => {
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
			.from(msMsvphLabel)
			.innerJoin(msvph, eq(msvph.id, msMsvphLabel.idMsvph))
			.where(eq(msMsvphLabel.idLabel, idLable))
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const gerMsvphMaker = async (idMaker: string, page: number = 1) => {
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
			.from(msMsvphMaker)
			.innerJoin(msvph, eq(msvph.id, msMsvphMaker.idMsvph))
			.where(eq(msMsvphMaker.idMaker, idMaker))
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const gerMsvphSeries = async (idSeries: string, page: number = 1) => {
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
			.from(msMsvphSeries)
			.innerJoin(msvph, eq(msvph.id, msMsvphSeries.idMsvph))
			.where(eq(msMsvphSeries.idSeries, idSeries))
			.orderBy(desc(msvph.date))
			.limit(ITEMS_PER_PAGE)
			.offset(offset);
		return data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const getDirectorsTotalPage = async (idDirector: string): Promise<number> => {
	const result = await db
		.select({ total: count() })
		.from(msMsvphDirector)
		.where(eq(msMsvphDirector.idDirector, idDirector));
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getDirector = async (id: string) => {
	const [data] = await db.select().from(msDirectors).where(eq(msDirectors.id, id)).limit(1);
	return data;
};

export const getGenresTotalPage = async (idGenre: string): Promise<number> => {
	const result = await db
		.select({ total: count() })
		.from(msMsvphGenre)
		.where(eq(msMsvphGenre.idGenre, idGenre));
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getGenre = async (id: string) => {
	const [data] = await db.select().from(msGenres).where(eq(msGenres.id, id)).limit(1);
	return data;
};

export const getLabelsTotalPage = async (idLabel: string): Promise<number> => {
	const result = await db
		.select({ total: count() })
		.from(msMsvphLabel)
		.where(eq(msMsvphLabel.idLabel, idLabel));
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getLabel = async (id: string) => {
	const [data] = await db.select().from(msLabels).where(eq(msLabels.id, id)).limit(1);
	return data;
};

export const getMakersTotalPage = async (idMaker: string): Promise<number> => {
	const result = await db
		.select({ total: count() })
		.from(msMsvphMaker)
		.where(eq(msMsvphMaker.idMaker, idMaker));
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getMaker = async (id: string) => {
	const [data] = await db.select().from(msMakers).where(eq(msMakers.id, id)).limit(1);
	return data;
};

export const getSeriesTotalPage = async (idSeries: string): Promise<number> => {
	const result = await db
		.select({ total: count() })
		.from(msMsvphSeries)
		.where(eq(msMsvphSeries.idSeries, idSeries));
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
};

export const getSerie = async (id: string) => {
	const [data] = await db.select().from(msSeries).where(eq(msSeries.id, id)).limit(1);
	return data;
};
