const BASE_URL = "http://localhost:5050/api/v1";

export interface KPIData {
  totalMovies: number;
  totalGenres: number;
  newMovies: number;
  lastSync: {
    lastSyncAt: string;
    source: string;
  } | null;
}

export interface ChartData {
  genrePie: Array<{ genre: string; total: number }>;
  moviesPerDay: Array<{ date: string; total: number }>;
  topGenres: Array<{ genre: string; total: number }>;
}

export interface SummaryData {
  totalMovies: number;
  mostPopularGenre: {
    genre: string;
    total: number;
  } | null;
  latestMovie: {
    title: string;
    createdAt: string;
  } | null;
  lastSync: {
    lastSyncAt: string;
    source: string;
  } | null;
}

export interface LatestMovie {
  id: string;
  title: string;
  releaseDate: string | null;
  rating: number | null;
  createdAt: string;
  genres: string | null;
}

export interface SyncLog {
  id: number;
  source: string;
  totalFetched: number;
  lastSyncAt: string;
}

export const dashboardService = {
  /**
   * Get KPI metrics (total movies, genres, new movies, last sync)
   */
  getKPI: async (startDate?: string, endDate?: string): Promise<KPIData> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await fetch(`${BASE_URL}/dashboard/kpi${query}`);
    const result = await response.json();
    return result.data;
  },

  /**
   * Get chart data (pie, column, top genres)
   */
  getCharts: async (
    startDate?: string,
    endDate?: string
  ): Promise<ChartData> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await fetch(`${BASE_URL}/dashboard/charts${query}`);
    const result = await response.json();
    return result.data;
  },

  /**
   * Get summary data
   */
  getSummary: async (
    startDate?: string,
    endDate?: string
  ): Promise<SummaryData> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await fetch(`${BASE_URL}/dashboard/summary${query}`);
    const result = await response.json();
    return result.data;
  },

  /**
   * Get latest movies
   */
  getLatestMovies: async (
    startDate?: string,
    endDate?: string
  ): Promise<LatestMovie[]> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await fetch(`${BASE_URL}/dashboard/latest-movies${query}`);
    const result = await response.json();
    return result.data;
  },

  /**
   * Get all sync logs
   */
  getSyncLogs: async (): Promise<SyncLog[]> => {
    // Note: The backend route is /sync/logs (outside dashboard prefix might need adjustment)
    // Looking at backend code, it's router.get("/sync/logs", getAllSyncLogs);
    // Usually routes are prefixed with /api/v1/sync in app.ts?
    // Let me check app.ts in backend.
    const response = await fetch(`${BASE_URL}/sync/logs`);
    const result = await response.json();
    return result; // It returns the array directly based on controller
  },
};
