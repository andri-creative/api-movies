"use client";

import { useState } from "react";
import { BaseLayout } from "@/components/layouts/base-layout";
import KPI from "./components/kpi";
import { MoviesPerDayChart } from "./components/bar-chart";
import { GenreBreakdown } from "./components/pie-chart";
import { DateFilter } from "./components/date-filter";
import { LatestMovies } from "./components/LatestMovies";

export default function Dashboard() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleFilterChange = (start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
  };

  return (
    <BaseLayout>
      <div className="flex-1 space-y-6 px-6 pt-0">
        <div className="@container/main space-y-6">
          <DateFilter onFilterChange={handleFilterChange} />
          <KPI startDate={startDate} endDate={endDate} />

          <div className="grid gap-6 grid-cols-1 @5xl:grid-cols-2">
            <MoviesPerDayChart startDate={startDate} endDate={endDate} />
            <GenreBreakdown startDate={startDate} endDate={endDate} />
          </div>

          <LatestMovies startDate={startDate} endDate={endDate} />
        </div>
      </div>
    </BaseLayout>
  );
}
