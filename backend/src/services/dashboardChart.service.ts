import { db } from "../db";
import { movies, genres, movieGenres } from "../db/schema";
import { and, gte, lte, eq, sql } from "drizzle-orm";

type DateRange = {
  start: Date;
  end: Date;
};

export class DashboardChartService {
  // PIE CHART: Movie per Genre

  static async getMoviesByGenre(range: DateRange) {
    const totalCount = sql<number>`CAST(COUNT(${movieGenres.movieId}) AS INT)`;

    return db
      .select({
        genre: genres.name,
        total: totalCount,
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
      .orderBy(totalCount);
  }

  // COLUMN CHART: Movie per Tanggal

  static async getMoviesPerDay(range: DateRange) {
    return db
      .select({
        date: sql<string>`DATE(${movies.createdAt})`,
        total: sql<number>`CAST(COUNT(*) AS INT)`,
      })
      .from(movies)
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      )
      .groupBy(sql`DATE(${movies.createdAt})`)
      .orderBy(sql`DATE(${movies.createdAt})`);
  }

  // ANALYTIC CHART: Top 5 Genre
  static async getTopGenres(range: DateRange) {
    const totalCount = sql<number>`CAST(COUNT(${movieGenres.movieId}) AS INT)`;

    return db
      .select({
        genre: genres.name,
        total: totalCount,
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
      .orderBy(sql`${totalCount} DESC`)
      .limit(5);
  }
}
