import { db } from "../db";
import { genres } from "../db/schema";

/* =========================
   GET ALL GENRES
========================= */
export async function getAllGenres() {
  return db.select().from(genres).orderBy(genres.name);
}
