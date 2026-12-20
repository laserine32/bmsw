import {
	pgTable,
	timestamp,
	text,
	uniqueIndex,
	foreignKey,
	primaryKey,
	serial,
	json,
	doublePrecision,
	numeric,
	integer
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const tags = pgTable(
	'Tags',
	{
		id: text().primaryKey().notNull(),
		tag: text().notNull()
	},
	(table) => [
		uniqueIndex('Tags_tag_key').using('btree', table.tag.asc().nullsLast().op('text_ops'))
	]
);

export const bookmark = pgTable(
	'Bookmark',
	{
		id: text().primaryKey().notNull(),
		url: text().notNull(),
		siteName: text('site_name'),
		title: text(),
		description: text(),
		type: text(),
		imageUrl: text('image_url'),
		image: text(),
		date: timestamp({ precision: 3, mode: 'string' })
			.default(sql`CURRENT_TIMESTAMP`)
			.notNull()
	},
	(table) => [
		uniqueIndex('Bookmark_url_key').using('btree', table.url.asc().nullsLast().op('text_ops'))
	]
);

export const bookmarkTags = pgTable(
	'BookmarkTags',
	{
		bookmarkId: text().notNull(),
		tagsId: text().notNull()
	},
	(table) => [
		foreignKey({
			columns: [table.bookmarkId],
			foreignColumns: [bookmark.id],
			name: 'BookmarkTags_bookmarkId_fkey'
		})
			.onUpdate('cascade')
			.onDelete('restrict'),
		foreignKey({
			columns: [table.tagsId],
			foreignColumns: [tags.id],
			name: 'BookmarkTags_tagsId_fkey'
		})
			.onUpdate('cascade')
			.onDelete('restrict'),
		primaryKey({ columns: [table.bookmarkId, table.tagsId], name: 'BookmarkTags_pkey' })
	]
);

export const msvph = pgTable('msvph', {
	id: text().primaryKey().notNull(),
	url: text().notNull(),
	siteName: text('site_name'),
	title: text(),
	description: text(),
	type: text(),
	imageUrl: text('image_url'),
	image: text(),
	date: timestamp({ precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull(),
	keywords: json(),
	directScore: doublePrecision('direct_score'),
	finalRating: numeric('final_rating', { precision: 3, scale: 2 })
});

export const msvphHistory = pgTable('msvph_history', {
	id: serial().primaryKey().notNull(),
	idBookmark: text('id_bookmark').notNull(),
	viewAt: timestamp('view_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msvphSimilarity = pgTable('msvph_similarity', {
	msvphId1: text('msvph_id_1').primaryKey().notNull(),
	msvphId2: text('msvph_id_2').primaryKey().notNull(),
	similarityScore: doublePrecision('similarity_score')
});

export const msArtists = pgTable('ms_artists', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	description: text(),
	imageUrl: text('image_url'),
	image: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msMsvphArtists = pgTable('ms_msvph_artist', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idArtist: text('id_artist').primaryKey().notNull()
});

export const msDirectors = pgTable('ms_directors', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msGenres = pgTable('ms_genres', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msLabels = pgTable('ms_labels', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msMakers = pgTable('ms_makers', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msSeries = pgTable('ms_series', {
	id: text().primaryKey().notNull(),
	link: text().notNull(),
	name: text(),
	dataCount: integer('data_count').default(0),
	createdAt: timestamp('created_at', { precision: 3, mode: 'string' })
		.default(sql`CURRENT_TIMESTAMP`)
		.notNull()
});

export const msMsvphDirector = pgTable('ms_msvph_director', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idDirector: text('id_director').primaryKey().notNull()
});

export const msMsvphGenre = pgTable('ms_msvph_genre', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idGenre: text('id_genre').primaryKey().notNull()
});

export const msMsvphLabel = pgTable('ms_msvph_label', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idLabel: text('id_label').primaryKey().notNull()
});

export const msMsvphMaker = pgTable('ms_msvph_maker', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idMaker: text('id_maker').primaryKey().notNull()
});

export const msMsvphSeries = pgTable('ms_msvph_series', {
	idMsvph: text('id_msvph').primaryKey().notNull(),
	idSeries: text('id_series').primaryKey().notNull()
});
