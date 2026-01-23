import { Request, Response } from "express";
import { db } from "../db";
import { syncLogs } from "../db/schema";
import { desc } from "drizzle-orm";

export async function getLastSync(req: Request, res: Response) {
  const [log] = await db
    .select()
    .from(syncLogs)
    .orderBy(desc(syncLogs.lastSyncAt))
    .limit(1);

  res.json(log ?? null);
}

export async function getAllSyncLogs(req: Request, res: Response) {
  const logs = await db
    .select()
    .from(syncLogs)
    .orderBy(desc(syncLogs.lastSyncAt));

  res.json(logs);
}
