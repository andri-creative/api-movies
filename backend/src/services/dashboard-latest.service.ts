import { db } from "../db";
import { movies, genres, movieGenres } from "../db/schema";
import { and, gte, lte, eq, sql } from "drizzle-orm";

type DateRange = {
  start: Date;
  end: Date;
};

export class DashboardLatestService {
  static async getLatestMovies(range: DateRange) {
    return db
      .select({
        id: movies.id,
        title: movies.title,
        releaseDate: movies.releaseDate,
        rating: movies.averageRating,
        createdAt: movies.createdAt,

        genres: sql<string>`
          STRING_AGG(${genres.name}, ', ')
        `,
      })
      .from(movies)
      .leftJoin(movieGenres, eq(movieGenres.movieId, movies.id))
      .leftJoin(genres, eq(movieGenres.genreId, genres.id))
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      )
      .groupBy(
        movies.id,
        movies.title,
        movies.releaseDate,
        movies.averageRating,
        movies.createdAt
      )
      .orderBy(sql`${movies.createdAt} DESC`)
      .limit(5);
  }
}
