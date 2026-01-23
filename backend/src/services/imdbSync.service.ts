import fetch from "node-fetch";
import { db } from "../db";
import { movies, genres, movieGenres, syncLogs } from "../db/schema";
import { eq, sql } from "drizzle-orm";
import { ImdbMovie } from "../types/imdb";

const IMDB_API_URL = "https://imdb236.p.rapidapi.com/api/imdb/top250-movies";

export async function syncImdbMovies() {
  const res = await fetch(IMDB_API_URL, {
    headers: {
      "x-rapidapi-key": process.env.RAPIDAPI_KEY!,
      "x-rapidapi-host": "imdb236.p.rapidapi.com",
    },
  });

  const data = (await res.json()) as ImdbMovie[];

  let total = 0;

  for (const item of data) {
    /* =========================
       1. UPSERT MOVIE
    ========================= */
    const [movie] = await db
      .insert(movies)
      .values({
        imdbId: item.id,
        title: item.primaryTitle,
        originalTitle: item.originalTitle,
        description: item.description,
        releaseDate: item.releaseDate,
        startYear: item.startYear,
        runtimeMinutes: item.runtimeMinutes,
        contentRating: item.contentRating,
        averageRating: item.averageRating,
        numVotes: item.numVotes,
        metascore: item.metascore,
        isAdult: item.isAdult,
        posterUrl: item.primaryImage,
        trailerUrl: item.trailer,
      })
      .onConflictDoUpdate({
        target: movies.imdbId,
        set: {
          averageRating: sql`excluded.average_rating`,
          numVotes: sql`excluded.num_votes`,
          metascore: sql`excluded.metascore`,
          updatedAt: sql`now()`,
        },
      })
      .returning();

    /* =========================
       2. GENRES
    ========================= */
    for (const genreName of item.genres ?? []) {
      const inserted = await db
        .insert(genres)
        .values({ name: genreName })
        .onConflictDoNothing()
        .returning();

      const genre =
        inserted[0] ??
        (await db.select().from(genres).where(eq(genres.name, genreName)))[0];

      if (!genre) {
        throw new Error(`Genre not found: ${genreName}`);
      }

      await db
        .insert(movieGenres)
        .values({
          movieId: movie.id,
          genreId: genre.id,
        })
        .onConflictDoNothing();
    }

    total++;
  }

  /* =========================
     3. SYNC LOG
  ========================= */
  await db.insert(syncLogs).values({
    source: "imdb",
    totalFetched: total,
  });

  return { total };
}
