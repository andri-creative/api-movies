import { Request, Response } from "express";
import { getDateRange } from "../utils/dateRange";
import { DashboardChartService } from "../services/dashboardChart.service";

export class DashboardChartController {
  static async getCharts(req: Request, res: Response) {
    try {
      const { start, end } = getDateRange(req.query);

      const [genrePie, moviesPerDay, topGenres] = await Promise.all([
        DashboardChartService.getMoviesByGenre({ start, end }), // pie
        DashboardChartService.getMoviesPerDay({ start, end }), // column
        DashboardChartService.getTopGenres({ start, end }), // analytic
      ]);

      return res.status(200).json({
        success: true,
        filter: { start, end },
        data: {
          genrePie,
          moviesPerDay,
          topGenres,
        },
      });
    } catch (error) {
      console.error("Dashboard Chart Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch dashboard charts",
      });
    }
  }
}
