import { eq, gte, lte } from "drizzle-orm";
import { movies } from "../db/schema";

export function buildMovieFilters(query: any) {
  const filters: any[] = [];

  if (query.isAdult !== undefined) {
    filters.push(eq(movies.isAdult, query.isAdult === "true"));
  }

  if (query.year) {
    filters.push(eq(movies.startYear, Number(query.year)));
  }

  if (query.ratingMin) {
    filters.push(gte(movies.averageRating, Number(query.ratingMin)));
  }

  if (query.ratingMax) {
    filters.push(lte(movies.averageRating, Number(query.ratingMax)));
  }

  return filters;
}
