import { Request, Response } from "express";
import { getDateRange } from "../utils/dateRange";
import { DashboardSummaryService } from "../services/dashboardSummary.service";

export class DashboardSummaryController {
  static async getSummary(req: Request, res: Response) {
    try {
      const range = getDateRange(req.query);

      const data = await DashboardSummaryService.getSummary(range);

      return res.status(200).json({
        success: true,
        filter: range,
        data,
      });
    } catch (error) {
      console.error("Dashboard Summary Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch dashboard summary",
      });
    }
  }
}
