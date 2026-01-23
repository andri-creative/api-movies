import { Router } from "express";
import { DashboardController } from "../controllers/dashboard.controller";
import { DashboardChartController } from "../controllers/dashboardChart.controller";
import { DashboardLatestController } from "../controllers/dashboard-latest.controller";
import { DashboardSummaryController } from "../controllers/dashboardSummary.controller";

const router = Router();

router.get("/kpi", DashboardController.getKpi);
router.get("/charts", DashboardChartController.getCharts);
router.get("/latest-movies", DashboardLatestController.getLatestMovies);
router.get("/summary", DashboardSummaryController.getSummary);

export default router;
