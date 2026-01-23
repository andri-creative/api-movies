import { Router } from "express";
import { syncImdbController } from "../controllers/imdbSync.controller";
import { getLastSync, getAllSyncLogs } from "../controllers/syncLog.controller";

const router = Router();

router.post("/sync/imdb", syncImdbController);
router.get("/sync/imdb/last", getLastSync);
router.get("/sync/logs", getAllSyncLogs);

export default router;
