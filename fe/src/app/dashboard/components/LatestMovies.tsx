"use client";

import { useEffect, useState } from "react";
import { dashboardService, type LatestMovie } from "@/service/dashboard";
import { DataTable } from "./Latest";

interface LatestMoviesProps {
  startDate: string;
  endDate: string;
}

export function LatestMovies({ startDate, endDate }: LatestMoviesProps) {
  const [movies, setMovies] = useState<LatestMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getLatestMovies(startDate, endDate);
        setMovies(data);
      } catch (error) {
        console.error("Failed to fetch latest movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [startDate, endDate]);

  // Transform API data to match the table schema
  const tableData = movies.map((movie, index) => ({
    id: index + 1,
    header: movie.title,
    type: movie.genres || "Unknown",
    status: "Done",
    target: movie.releaseDate || "N/A",
    limit: movie.rating?.toFixed(1) || "N/A",
    reviewer: new Date(movie.createdAt).toLocaleDateString(),
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-muted-foreground">Loading latest movies...</div>
      </div>
    );
  }

  return <DataTable data={tableData} />;
}
