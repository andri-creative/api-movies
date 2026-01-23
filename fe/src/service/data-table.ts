import { movieSchema } from "@/app/datas/data/schema";
import { z } from "zod";

const BASE_URL = "http://localhost:5050/api/v1";

const movieListResponseSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  data: z.array(movieSchema),
});

export type MovieListResponse = z.infer<typeof movieListResponseSchema>;

export interface MovieFilters {
  page?: number;
  limit?: number;
  search?: string;
  year?: number;
  ratingMin?: number;
  ratingMax?: number;
  isAdult?: boolean;
}

export const getAllMovies = async (
  params?: MovieFilters
): Promise<MovieListResponse> => {
  const searchParams = new URLSearchParams();

  if (params?.page) searchParams.append("page", params.page.toString());
  if (params?.limit) searchParams.append("limit", params.limit.toString());
  if (params?.search) searchParams.append("search", params.search);
  if (params?.year) searchParams.append("year", params.year.toString());
  if (params?.ratingMin)
    searchParams.append("ratingMin", params.ratingMin.toString());
  if (params?.ratingMax)
    searchParams.append("ratingMax", params.ratingMax.toString());
  if (params?.isAdult !== undefined)
    searchParams.append("isAdult", params.isAdult.toString());

  const url = `${BASE_URL}/movies?${searchParams.toString()}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  const json = await res.json();

  const parsed = movieListResponseSchema.parse(json);

  return parsed;
};

// Get all genres
export const getAllGenres = async () => {
  const res = await fetch(`${BASE_URL}/genres`);

  if (!res.ok) {
    throw new Error("Failed to fetch genres");
  }

  const json = await res.json();
  return json.data as { id: string; name: string }[];
};

export const createMovie = async (payload: any) => {
  const res = await fetch(`${BASE_URL}/movies`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("API ERROR:", text);
    throw new Error("Failed to create movie");
  }

  const json = await res.json();
  return json.data;
};

// Get movie by ID
export const getMovieById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movies/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch movie");
  }

  const json = await res.json();
  console.log("GET MOVIE BY ID RESPONSE:", json);

  return json.data || json;
};

// Update movie
export const updateMovie = async (id: string, payload: any) => {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("API ERROR:", text);
    throw new Error("Failed to update movie");
  }

  const json = await res.json();
  return json.data;
};

// Delete movie
export const deleteMovie = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("API ERROR:", text);
    throw new Error("Failed to delete movie");
  }

  return true;
};
