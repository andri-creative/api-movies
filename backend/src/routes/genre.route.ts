import { Router } from "express";
import { getGenres } from "../controllers/genre.controller";

const router = Router();

router.get("/genres", getGenres);

export default router;
