import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  date,
  timestamp,
  real,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm";

/* =========================
   MOVIES
========================= */
export const movies = pgTable("movies", {
  id: uuid("id").defaultRandom().primaryKey(),

  imdbId: varchar("imdb_id", { length: 20 }).notNull().unique(),

  title: varchar("title", { length: 255 }).notNull(),
  originalTitle: varchar("original_title", { length: 255 }),

  description: text("description"),

  releaseDate: date("release_date"),
  startYear: integer("start_year"),

  runtimeMinutes: integer("runtime_minutes"),

  contentRating: varchar("content_rating", { length: 10 }),

  averageRating: real("average_rating"),
  numVotes: integer("num_votes"),
  metascore: integer("metascore"),

  isAdult: boolean("is_adult").default(false),

  posterUrl: text("poster_url"),
  trailerUrl: text("trailer_url"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/* =========================
   GENRES
========================= */
export const genres = pgTable("genres", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
});

/* =========================
   MOVIE_GENRES (Pivot)
========================= */
export const movieGenres = pgTable("movie_genres", {
  movieId: uuid("movie_id")
    .notNull()
    .references(() => movies.id, { onDelete: "cascade" }),

  genreId: uuid("genre_id")
    .notNull()
    .references(() => genres.id, { onDelete: "cascade" }),
});

/* =========================
   SYNC LOGS
========================= */
export const syncLogs = pgTable("sync_logs", {
  id: uuid("id").defaultRandom().primaryKey(),

  source: varchar("source", { length: 50 }).notNull(), // imdb

  lastSyncAt: timestamp("last_sync_at", { withTimezone: true })
    .defaultNow()
    .notNull(),

  totalFetched: integer("total_fetched"),
});

/* =========================
   RELATIONS
========================= */
export const moviesRelations = relations(movies, ({ many }) => ({
  movieGenres: many(movieGenres),
}));

export const genresRelations = relations(genres, ({ many }) => ({
  movieGenres: many(movieGenres),
}));

export const movieGenresRelations = relations(movieGenres, ({ one }) => ({
  movie: one(movies, {
    fields: [movieGenres.movieId],
    references: [movies.id],
  }),
  genre: one(genres, {
    fields: [movieGenres.genreId],
    references: [genres.id],
  }),
}));
