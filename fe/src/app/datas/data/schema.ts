import { z } from "zod";

export const genreSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const movieSchema = z.object({
  id: z.string(),
  imdbId: z.string(),
  title: z.string(),
  originalTitle: z.string().nullable(),
  description: z.string().nullable(),
  releaseDate: z.string().nullable(),
  startYear: z.number().nullable(),
  runtimeMinutes: z.number().nullable(),
  contentRating: z.string().nullable(),
  averageRating: z.number().nullable(),
  numVotes: z.number().nullable(),
  metascore: z.number().nullable(),
  isAdult: z.boolean(),
  posterUrl: z.string().nullable(),
  trailerUrl: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  genres: z.array(genreSchema),
});

export type Movie = z.infer<typeof movieSchema>;
