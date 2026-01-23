import { Request, Response } from "express";
import { DashboardService } from "../services/dashboard.service";
import { getDateRange } from "../utils/dateRange";

export class DashboardController {
  static async getKpi(req: Request, res: Response) {
    try {
      const { start, end } = getDateRange(req.query);

      const data = await DashboardService.getDashboardKpi({
        start,
        end,
      });

      return res.status(200).json({
        success: true,
        filter: { start, end },
        data,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch dashboard KPI",
      });
    }
  }
}
