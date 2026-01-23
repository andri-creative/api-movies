import { Request, Response } from "express";
import {
  getMoviesService,
  getMovieByIdService,
  updateMovieService,
  deleteMovieService,
  createMovieService,
} from "../services/movie.service";
import { getPagination } from "../utils/pagination";
import { buildSearch } from "../utils/search";
import { buildMovieFilters } from "../utils/filters";
import { buildMovieSort } from "../utils/sorting";
import { movies } from "../db/schema";

export async function getMovies(req: Request, res: Response) {
  const { page, limit, offset } = getPagination(req.query);

  const filters = buildMovieFilters(req.query);
  const search = buildSearch(movies.title, req.query.search as string);
  if (search) filters.push(search);

  const sort = buildMovieSort(req.query);

  const result = await getMoviesService({
    limit,
    offset,
    filters,
    sort,
  });

  res.json({
    page,
    limit,
    total: result.total,
    data: result.data,
  });
}

export async function getMovieDetail(req: Request, res: Response) {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({ message: "Invalid movie id" });
  }

  const movie = await getMovieByIdService(id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
}

export async function createMovie(req: Request, res: Response) {
  const movie = await createMovieService(req.body);

  res.status(201).json({
    message: "Movie created",
    data: movie,
  });
}

export async function updateMovie(req: Request, res: Response) {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({ message: "Invalid movie id" });
  }

  const movie = await updateMovieService(id, req.body);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json({
    message: "Movie updated",
    data: movie,
  });
}

export async function deleteMovie(req: Request, res: Response) {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({ message: "Invalid movie id" });
  }

  await deleteMovieService(id);

  res.json({
    message: "Movie deleted",
  });
}
