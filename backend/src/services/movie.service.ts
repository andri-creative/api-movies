import { db } from "../db";
import { movies, genres, movieGenres } from "../db/schema";
import { and, desc, asc, eq, gte, lte, ilike, sql } from "drizzle-orm";
import { getTableColumns } from "drizzle-orm";

/* =========================
   GET ALL MOVIES (with filters, pagination, and genres)
========================= */
export async function getMoviesService({
  limit,
  offset,
  filters,
  sort,
}: {
  limit: number;
  offset: number;
  filters: any[];
  sort: any;
}) {
  const [{ count }] = await db
    .select({ count: sql<number>`count(DISTINCT ${movies.id})::int` })
    .from(movies)
    .leftJoin(movieGenres, eq(movieGenres.movieId, movies.id))
    .leftJoin(genres, eq(genres.id, movieGenres.genreId))
    .where(filters.length ? and(...filters) : undefined);

  const moviesData = await db
    .selectDistinct(getTableColumns(movies))
    .from(movies)
    .leftJoin(movieGenres, eq(movieGenres.movieId, movies.id))
    .leftJoin(genres, eq(genres.id, movieGenres.genreId))
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(sort)
    .limit(limit)
    .offset(offset);

  const moviesWithGenres = await Promise.all(
    moviesData.map(async (movie) => {
      const movieGenresList = await db
        .select({
          id: genres.id,
          name: genres.name,
        })
        .from(movieGenres)
        .innerJoin(genres, eq(movieGenres.genreId, genres.id))
        .where(eq(movieGenres.movieId, movie.id));

      return {
        ...movie,
        genres: movieGenresList,
      };
    })
  );

  return {
    data: moviesWithGenres,
    total: count,
  };
}

/* =========================
   GET MOVIE BY ID (with genres)
========================= */
export async function getMovieByIdService(id: string) {
  const result = await db
    .select()
    .from(movies)
    .where(eq(movies.id, id))
    .limit(1);

  if (!result[0]) {
    return null;
  }

  const movieGenresList = await db
    .select({
      id: genres.id,
      name: genres.name,
    })
    .from(movieGenres)
    .innerJoin(genres, eq(movieGenres.genreId, genres.id))
    .where(eq(movieGenres.movieId, id));

  return {
    ...result[0],
    genres: movieGenresList,
  };
}

export type CreateMovieInput = typeof movies.$inferInsert & {
  genreIds?: string[];
};

/* =========================
   CREATE MOVIE (with genres)
========================= */
export async function createMovieService(data: CreateMovieInput) {
  const { genreIds, ...movieData } = data;

  const [movie] = await db.insert(movies).values(movieData).returning();

  if (genreIds && genreIds.length > 0) {
    for (const genreId of genreIds) {
      await db
        .insert(movieGenres)
        .values({
          movieId: movie.id,
          genreId: genreId,
        })
        .onConflictDoNothing();
    }
  }

  return getMovieByIdService(movie.id);
}

/* =========================
   UPDATE MOVIE (with genres)
========================= */
export async function updateMovieService(
  id: string,
  payload: Partial<typeof movies.$inferInsert> & { genreIds?: string[] }
) {
  const { genreIds, ...movieData } = payload;

  const result = await db
    .update(movies)
    .set({
      ...movieData,
      updatedAt: sql`now()`,
    })
    .where(eq(movies.id, id))
    .returning();

  if (!result[0]) {
    return null;
  }

  if (genreIds !== undefined) {
    await db.delete(movieGenres).where(eq(movieGenres.movieId, id));
    if (genreIds.length > 0) {
      for (const genreId of genreIds) {
        await db
          .insert(movieGenres)
          .values({
            movieId: result[0].id,
            genreId: genreId,
          })
          .onConflictDoNothing();
      }
    }
  }

  return getMovieByIdService(id);
}

/* =========================
   DELETE MOVIE
========================= */
export async function deleteMovieService(id: string) {
  return db.delete(movies).where(eq(movies.id, id));
}
