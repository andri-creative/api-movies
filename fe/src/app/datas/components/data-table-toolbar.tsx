"use client";

import { useEffect, useState } from "react";
import type { Table } from "@tanstack/react-table";
import { RefreshCcw, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTableViewOptions } from "./data-table-view-options";
import type { FilterState } from "./data-table";
import { getAllGenres } from "@/service/data-table";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  filters?: FilterState;
  onFiltersChange?: (filters: FilterState) => void;
  onAddTask?: () => void;
}

// Generate year options (from 1900 to current year)
const currentYear = new Date().getFullYear();
const yearOptions = Array.from(
  { length: currentYear - 1899 },
  (_, i) => currentYear - i
);

export function DataTableToolbar<TData>({
  table,
  filters,
  onFiltersChange,
  onAddTask,
}: DataTableToolbarProps<TData>) {
  const [genres, setGenres] = useState<{ id: string; name: string }[]>([]);
  const [searchInput, setSearchInput] = useState(filters?.search || "");

  useEffect(() => {
    // Load genres from API
    getAllGenres()
      .then(setGenres)
      .catch((error) => console.error("Failed to load genres:", error));
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters?.search) {
        onFiltersChange?.({ ...filters!, search: searchInput });
      }
    }, 500); // Wait 500ms after user stops typing

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Update local search when filters change externally (e.g., reset)
  useEffect(() => {
    setSearchInput(filters?.search || "");
  }, [filters?.search]);

  const hasFilters = filters?.search || filters?.year || filters?.genre;

  const handleYearChange = (value: string) => {
    onFiltersChange?.({
      ...filters!,
      year: value === "all" ? undefined : Number(value),
    });
  };

  const handleGenreChange = (value: string) => {
    onFiltersChange?.({
      ...filters!,
      genre: value === "all" ? undefined : value,
    });
  };

  const handleResetFilters = () => {
    setSearchInput(""); // Clear local search input
    onFiltersChange?.({
      search: "",
      year: undefined,
      genre: undefined,
    });
  };

  return (
    <div className="space-y-4">
      {/* Filter Section */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Year Filter */}
          <Select
            value={filters?.year?.toString() || "all"}
            onValueChange={handleYearChange}
          >
            <SelectTrigger className="w-full cursor-pointer">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="cursor-pointer">
                All Years
              </SelectItem>
              {yearOptions.map((year) => (
                <SelectItem
                  key={year}
                  value={year.toString()}
                  className="cursor-pointer"
                >
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Genre Filter */}
          <Select
            value={filters?.genre || "all"}
            onValueChange={handleGenreChange}
          >
            <SelectTrigger className="w-full cursor-pointer">
              <SelectValue placeholder="Genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="cursor-pointer">
                All Genres
              </SelectItem>
              {genres.map((genre) => (
                <SelectItem
                  key={genre.id}
                  value={genre.name}
                  className="cursor-pointer"
                >
                  {genre.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search and Actions Section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <Input
            placeholder="Search movies..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-[200px] lg:w-[300px] cursor-text"
          />
          <Button
            variant="outline"
            onClick={handleResetFilters}
            className="px-3 cursor-pointer"
            disabled={!hasFilters}
          >
            <RefreshCcw className="h-4 w-4" />
            <span className="hidden lg:block">Reset Filters</span>
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <DataTableViewOptions table={table} />
          <Button
            variant="default"
            size="sm"
            className="cursor-pointer"
            onClick={onAddTask}
          >
            <Plus className="w-4 h-4" />
            Add Movie
          </Button>
        </div>
      </div>
    </div>
  );
}
