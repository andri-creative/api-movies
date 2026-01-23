import { asc, desc } from "drizzle-orm";
import { movies } from "../db/schema";

export function buildMovieSort(query: any) {
  const columnMap: Record<string, any> = {
    title: movies.title,
    year: movies.startYear,
    rating: movies.averageRating,
    updatedAt: movies.updatedAt,
  };

  const sortBy = columnMap[query.sortBy] || movies.updatedAt;
  const direction = query.order === "asc" ? asc : desc;

  return direction(sortBy);
}
