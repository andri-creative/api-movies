import { Request, Response } from "express";
import { getAllGenres } from "../services/genre.service";

export async function getGenres(_req: Request, res: Response) {
  const genres = await getAllGenres();

  res.json({
    data: genres,
  });
}
