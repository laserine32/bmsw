import { count, desc, eq, sql } from 'drizzle-orm';
import { db } from '..';
import { msvph, msvphHistory } from '../schema';
import { formatStringTimeAgo } from '$lib/utils';

const ITEMS_PER_PAGE = 100;

export const getHistoryPagin = async (page: number = 1) => {
	const offset = (page - 1) * ITEMS_PER_PAGE;
	const data = await db
		.select({
			id: sql<string>`COALESCE(${msvph.id}, '')`,
			url: sql<string>`COALESCE(${msvph.url}, '')`,
			siteName: msvph.siteName,
			title: msvph.title,
			description: msvph.description,
			type: msvph.type,
			imageUrl: msvph.imageUrl,
			image: msvph.image,
			date: msvphHistory.viewAt
		})
		.from(msvphHistory)
		.leftJoin(msvph, eq(msvphHistory.idBookmark, msvph.id))
		.orderBy(desc(msvphHistory.viewAt))
		.limit(ITEMS_PER_PAGE)
		.offset(offset);
	return data.map((e) => ({ ...e, date: formatStringTimeAgo(e.date) }));
	// console.log(data[0].date);
	// console.log(formatStringTimeAgo(data[0].date));
	// return data;
};

export const getHistoryTotalPage = async (): Promise<number> => {
	const result = await db.select({ total: count() }).from(msvphHistory);
	const total = Number(result[0]?.total ?? 0);
	return Math.ceil(total / ITEMS_PER_PAGE);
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

export async function recalculateRatings() {
	const DECAY_RATE = 0.05; // Peluruhan poin per hari
	const ALPHA = 0.7; // 70% pengaruh klik langsung, 30% pengaruh kemiripan metadata
	const BETA = Number((1 - ALPHA).toFixed(2));

	await db.execute(sql`WITH 
		-- 1. Hitung Direct Score dengan Time-Decay dari seluruh riwayat
		direct_scores AS (
			SELECT 
				id_bookmark as gambar_id,
				SUM(
					EXP(-${DECAY_RATE}::float8 * EXTRACT(EPOCH FROM (NOW() - view_at)) / 86400.0)
				) AS d_score
			FROM msvph_history
			GROUP BY id_bookmark
		),
		-- 2. Sebarkan skor ke gambar-gambar yang mirip
		propagated_scores AS (
			SELECT 
				s.msvph_id_1 AS gambar_id,
				SUM(s.similarity_score * ds.d_score) / NULLIF(SUM(s.similarity_score), 0) AS sim_score
			FROM msvph_similarity s
			JOIN direct_scores ds ON s.msvph_id_2 = ds.gambar_id
			GROUP BY s.msvph_id_1
		),
		-- 3. Gabungkan skor langsung + propagasi untuk setiap gambar
		combined AS (
			SELECT 
				g.id AS gambar_id,
				COALESCE(ds.d_score, 0) AS d_score,
				((${ALPHA}::float8) * COALESCE(ds.d_score, 0)) + ((${BETA}::float8) * COALESCE(ps.sim_score, 0)) AS total_score
			FROM msvph g
			LEFT JOIN direct_scores ds ON g.id = ds.gambar_id
			LEFT JOIN propagated_scores ps ON g.id = ps.gambar_id
		),
		-- 4. Ambil batas min & max untuk skala 1.00 - 5.00
		bounds AS (
			SELECT 
				MIN(total_score) AS min_s,
				MAX(total_score) AS max_s
			FROM combined
		)
		-- 5. Update langsung kolom direct_score & final_rating di tbl_gambar
		UPDATE msvph AS g
		SET 
			direct_score = c.d_score,
			final_rating = CASE 
				WHEN b.max_s = b.min_s OR b.max_s = 0 THEN 1.00
				ELSE ROUND((1.0 + 4.0 * ((c.total_score - b.min_s) / (b.max_s - b.min_s)))::numeric, 2)
			END
		FROM combined c
		CROSS JOIN bounds b
		WHERE g.id = c.gambar_id
		  -- Optimasi NeonDB: hanya tulis ulang baris yang nilainya benar-benar berubah
		  AND (
			g.direct_score IS DISTINCT FROM c.d_score::real
			OR g.final_rating IS DISTINCT FROM (
				CASE 
					WHEN b.max_s = b.min_s OR b.max_s = 0 THEN 1.00
					ELSE ROUND((1.0 + 4.0 * ((c.total_score - b.min_s) / (b.max_s - b.min_s)))::numeric, 2)
				END
			)
		  );`);
}
