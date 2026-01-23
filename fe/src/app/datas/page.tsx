"use client";
import { BaseLayout } from "@/components/layouts/base-layout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable, type FilterState } from "./components/data-table";
import { getColumns } from "./components/columns";
import { getAllMovies } from "@/service/data-table";
import type { Movie } from "./data/schema";

export default function Data() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [totalMovies, setTotalMovies] = useState(0);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    year: undefined,
    genre: undefined,
  });

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      try {
        const result = await getAllMovies({
          page: pagination.pageIndex + 1,
          limit: pagination.pageSize,
          search: filters.search || undefined,
          year: filters.year,
        });

        setMovies(result.data);
        setTotalMovies(result.total);

        console.log("API Response:", {
          page: result.page,
          limit: result.limit,
          total: result.total,
          dataLength: result.data.length,
          calculatedPageCount: Math.ceil(result.total / result.limit),
        });
      } catch (error) {
        console.error("Failed to load movies:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [pagination.pageIndex, pagination.pageSize, filters, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleDeleteMovie = (id: string) => {
    setMovies((prev) => prev.filter((m) => m.id !== id));
    handleRefresh();
  };

  const pageCount = Math.ceil(totalMovies / pagination.pageSize);

  console.log("Pagination State:", {
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize,
    totalMovies,
    pageCount,
  });

  const handleAddMovie = () => {
    navigate("/data/create");
  };

  if (loading && refreshKey === 0) {
    return (
      <BaseLayout title="Movies" description="Movie management system">
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading movies...</div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="hidden h-full flex-1 flex-col space-y-6 px-4 md:px-6 md:flex">
        <Card>
          <CardHeader>
            <CardTitle>Movie Management</CardTitle>
            <CardDescription>
              View, filter, and manage all your movies in one place
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={movies}
              columns={getColumns(handleDeleteMovie)}
              pageCount={pageCount}
              pagination={pagination}
              onPaginationChange={setPagination}
              filters={filters}
              onFiltersChange={setFilters}
              onAddTask={handleAddMovie}
            />
          </CardContent>
        </Card>
      </div>
    </BaseLayout>
  );
}
