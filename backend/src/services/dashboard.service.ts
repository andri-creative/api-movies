import { db } from "../db";
import { movies, genres, syncLogs } from "../db/schema";
import { count, desc, gte, lte, and } from "drizzle-orm";

type DateRange = {
  start: Date;
  end: Date;
};

export class DashboardService {
  static async getTotalMovies(range: DateRange) {
    const result = await db
      .select({ total: count() })
      .from(movies)
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      );

    return result[0]?.total ?? 0;
  }

  static async getTotalGenres() {
    const result = await db.select({ total: count() }).from(genres);

    return result[0]?.total ?? 0;
  }

  static async getNewMovies(range: DateRange) {
    const result = await db
      .select({ total: count() })
      .from(movies)
      .where(
        and(
          gte(movies.createdAt, range.start),
          lte(movies.createdAt, range.end)
        )
      );

    return result[0]?.total ?? 0;
  }

  static async getLastSyncTime() {
    const result = await db
      .select({
        lastSyncAt: syncLogs.lastSyncAt,
        source: syncLogs.source,
      })
      .from(syncLogs)
      .orderBy(desc(syncLogs.lastSyncAt))
      .limit(1);

    return result[0] ?? null;
  }

  static async getDashboardKpi(range: DateRange) {
    const [totalMovies, totalGenres, newMovies, lastSync] = await Promise.all([
      this.getTotalMovies(range),
      this.getTotalGenres(),
      this.getNewMovies(range),
      this.getLastSyncTime(),
    ]);

    return {
      totalMovies,
      totalGenres,
      newMovies,
      lastSync,
    };
  }
}
