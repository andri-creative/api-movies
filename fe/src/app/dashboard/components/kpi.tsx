"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Film, Tag, Calendar, RefreshCw } from "lucide-react";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dashboardService } from "@/service/dashboard";
import type { KPIData } from "@/service/dashboard";

interface KPIMetric {
  title: string;
  value: string;
  description: string;
  icon: any;
  footer: string;
  subfooter: string;
  loading?: boolean;
}

interface KPIProps {
  startDate?: string;
  endDate?: string;
}

export default function KPI({ startDate, endDate }: KPIProps) {
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKPI = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getKPI(startDate, endDate);
        setKpiData(data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch KPI:", err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchKPI();
  }, [startDate, endDate]);

  if (loading) {
    return (
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 @5xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="cursor-pointer animate-pulse">
            <CardHeader>
              <CardDescription>Loading...</CardDescription>
              <CardTitle className="text-2xl font-semibold">--</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  if (error || !kpiData) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        <p className="font-semibold">Error loading dashboard</p>
        <p className="text-sm">{error || "No data available"}</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const metrics: KPIMetric[] = [
    {
      title: "Total Movies",
      value: kpiData.totalMovies.toLocaleString(),
      description: "Movies in database",
      icon: Film,
      footer: "All time movies",
      subfooter: "Movies from IMDb database",
    },
    {
      title: "Total Genres",
      value: kpiData.totalGenres.toLocaleString(),
      description: "Genre categories",
      icon: Tag,
      footer: "Active genres",
      subfooter: "Diverse movie categories",
    },
    {
      title: "New Movies",
      value: kpiData.newMovies.toLocaleString(),
      description: "Last 30 days",
      icon: Calendar,
      footer: "Recently added",
      subfooter: "New additions this month",
    },
    {
      title: "Last Sync",
      value: kpiData.lastSync?.source.toUpperCase() || "N/A",
      description: kpiData.lastSync
        ? formatDate(kpiData.lastSync.lastSyncAt)
        : "No sync yet",
      icon: RefreshCw,
      footer: kpiData.lastSync ? "Synced successfully" : "Not synced",
      subfooter: kpiData.lastSync
        ? `From ${kpiData.lastSync.source}`
        : "Waiting for sync",
    },
  ];

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 @5xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <Card
            key={metric.title}
            className="cursor-pointer hover:shadow-md transition-shadow"
          >
            <CardHeader>
              <CardDescription>{metric.title}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {metric.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  <Icon className="h-4 w-4" />
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {metric.footer} <TrendingUp className="size-4" />
              </div>
              <div className="text-muted-foreground">{metric.subfooter}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
