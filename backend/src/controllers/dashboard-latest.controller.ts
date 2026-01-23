import { Request, Response } from "express";
import { DashboardLatestService } from "../services/dashboard-latest.service";
import { getDateRange } from "../utils/dateRange";

export class DashboardLatestController {
  static async getLatestMovies(req: Request, res: Response) {
    try {
      const range = getDateRange(req.query);

      const data = await DashboardLatestService.getLatestMovies(range);

      return res.status(200).json({
        success: true,
        filter: range,
        data,
      });
    } catch (error) {
      console.error("Latest Movies Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch latest movies",
      });
    }
  }
}
