import { ilike } from "drizzle-orm";

export function buildSearch(column: any, keyword?: string) {
  if (!keyword) return null;
  return ilike(column, `%${keyword}%`);
}
