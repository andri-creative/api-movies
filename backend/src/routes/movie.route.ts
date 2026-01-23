import { Router } from "express";
import {
  getMovies,
  getMovieDetail,
  updateMovie,
  deleteMovie,
  createMovie,
} from "../controllers/movie.controller";

const router = Router();

router.post("/movies", createMovie);
router.get("/movies", getMovies);
router.get("/movies/:id", getMovieDetail);
router.put("/movies/:id", updateMovie);
router.delete("/movies/:id", deleteMovie);

export default router;
