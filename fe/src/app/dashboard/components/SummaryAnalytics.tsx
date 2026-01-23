"use client";

import { useEffect, useState } from "react";
import { dashboardService, type SummaryData } from "@/service/dashboard";
import { TrendingUp, Film, Calendar, Database } from "lucide-react";

interface SummaryAnalyticsProps {
  startDate: string;
  endDate: string;
}

export function SummaryAnalytics({
  startDate,
  endDate,
}: SummaryAnalyticsProps) {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getSummary(startDate, endDate);
        setSummary(data);
      } catch (error) {
        console.error("Failed to fetch summary:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [startDate, endDate]);

  if (loading) {
    return (
      <div className="rounded-xl border bg-card p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="rounded-xl border bg-linear-to-br from-card via-card to-muted/20 p-6 shadow-lg">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          📊 Analytics Summary
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Ringkasan data dan insights terbaru
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Movies */}
        <div className="group relative overflow-hidden rounded-lg border bg-linear-to-br from-blue-500/10 via-blue-500/5 to-transparent p-4 transition-all hover:shadow-md hover:scale-105">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Total Movies
              </p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {summary.totalMovies.toLocaleString()}
              </p>
            </div>
            <div className="rounded-full bg-blue-500/20 p-2">
              <Film className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            Total film dalam database
          </div>
        </div>

        {/* Most Popular Genre */}
        <div className="group relative overflow-hidden rounded-lg border bg-linear-to-br from-purple-500/10 via-purple-500/5 to-transparent p-4 transition-all hover:shadow-md hover:scale-105">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Top Genre
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {summary.mostPopularGenre?.genre || "N/A"}
              </p>
            </div>
            <div className="rounded-full bg-purple-500/20 p-2">
              <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {summary.mostPopularGenre?.total || 0} movies
          </div>
        </div>

        {/* Latest Movie */}
        <div className="group relative overflow-hidden rounded-lg border bg-linear-to-br from-green-500/10 via-green-500/5 to-transparent p-4 transition-all hover:shadow-md hover:scale-105">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Latest Movie
              </p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400 line-clamp-1">
                {summary.latestMovie?.title || "N/A"}
              </p>
            </div>
            <div className="rounded-full bg-green-500/20 p-2">
              <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {summary.latestMovie?.createdAt
              ? formatDate(summary.latestMovie.createdAt)
              : "N/A"}
          </div>
        </div>

        {/* Last Sync */}
        <div className="group relative overflow-hidden rounded-lg border bg-linear-to-br from-orange-500/10 via-orange-500/5 to-transparent p-4 transition-all hover:shadow-md hover:scale-105">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Last Sync
              </p>
              <p className="text-lg font-bold text-orange-600 dark:text-orange-400 uppercase">
                {summary.lastSync?.source || "N/A"}
              </p>
            </div>
            <div className="rounded-full bg-orange-500/20 p-2">
              <Database className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {summary.lastSync?.lastSyncAt
              ? formatDate(summary.lastSync.lastSyncAt)
              : "N/A"}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="mt-6 rounded-lg border bg-muted/30 p-4">
        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          Performance Insights
        </h4>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Kategori Terbanyak</p>
            <p className="text-sm font-semibold">
              {summary.mostPopularGenre?.genre || "N/A"} (
              {summary.mostPopularGenre?.total || 0} movies)
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Data Terbaru</p>
            <p className="text-sm font-semibold">
              {summary.latestMovie?.title || "N/A"}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Sumber Data</p>
            <p className="text-sm font-semibold uppercase">
              {summary.lastSync?.source || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
