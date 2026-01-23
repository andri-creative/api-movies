import { db } from "../db";
import { movies, genres, movieGenres, syncLogs } from "../db/schema";
import { and, gte, lte, eq, sql, desc } from "drizzle-orm";

type DateRange = {
  start: Date;
  end: Date;
};

export class DashboardSummaryService {
  static async getSummary(range: DateRange) {
    const totalMoviesQuery = db
      .select({
        total: sql<number>`CAST(COUNT(*) AS INT)`,
      })
      .from(movies)
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      );

    const topGenreQuery = db
      .select({
        genre: genres.name,
        total: sql<number>`CAST(COUNT(${movieGenres.movieId}) AS INT)`,
      })
      .from(movieGenres)
      .innerJoin(movies, eq(movieGenres.movieId, movies.id))
      .innerJoin(genres, eq(movieGenres.genreId, genres.id))
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      )
      .groupBy(genres.name)
      .orderBy(sql`COUNT(${movieGenres.movieId}) DESC`)
      .limit(1);

    const latestMovieQuery = db
      .select({
        title: movies.title,
        createdAt: movies.createdAt,
      })
      .from(movies)
      .orderBy(desc(movies.createdAt))
      .limit(1);

    const lastSyncQuery = db
      .select({
        lastSyncAt: syncLogs.lastSyncAt,
        source: syncLogs.source,
      })
      .from(syncLogs)
      .orderBy(desc(syncLogs.lastSyncAt))
      .limit(1);

    const [totalMovies, topGenre, latestMovie, lastSync] = await Promise.all([
      totalMoviesQuery,
      topGenreQuery,
      latestMovieQuery,
      lastSyncQuery,
    ]);

    return {
      totalMovies: totalMovies[0]?.total ?? 0,

      mostPopularGenre: topGenre[0]
        ? {
            genre: topGenre[0].genre,
            total: topGenre[0].total,
          }
        : null,

      latestMovie: latestMovie[0] ?? null,

      lastSync: lastSync[0] ?? null,
    };
  }
}
