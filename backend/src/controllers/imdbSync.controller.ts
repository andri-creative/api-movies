import { Request, Response } from "express";
import { syncImdbMovies } from "../services/imdbSync.service";

export const syncImdbController = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await syncImdbMovies();

    res.json({
      message: "IMDb sync success",
      ...result,
    });
  } catch (error) {
    console.error("Error in syncImdbController:", error);
    res.status(500).json({
      message: "IMDb sync failed",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
