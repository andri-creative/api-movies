"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { dashboardService } from "@/service/dashboard";
import type { ChartData } from "@/service/dashboard";

const chartConfig = {
  total: {
    label: "Movies Added",
    color: "var(--chart-1)",
  },
};

interface MoviesPerDayChartProps {
  startDate?: string;
  endDate?: string;
}

export function MoviesPerDayChart({
  startDate,
  endDate,
}: MoviesPerDayChartProps) {
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getCharts(startDate, endDate);
        setChartData(data);
      } catch (err) {
        console.error("Failed to fetch charts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharts();
  }, [startDate, endDate]);

  if (loading || !chartData) {
    return (
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Movies Per Day</CardTitle>
          <CardDescription>Loading...</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-[300px]">
          <div className="text-muted-foreground">Loading chart data...</div>
        </CardContent>
      </Card>
    );
  }

  const barData = chartData.moviesPerDay.map((item) => ({
    date: new Date(item.date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
    }),
    fullDate: item.date,
    total: item.total,
  }));

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Movies Per Day</CardTitle>
        <CardDescription>
          Daily movie additions over selected period
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Bar Chart */}
          <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <BarChart
              data={barData}
              margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                className="text-xs"
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: "var(--border)" }}
                axisLine={{ stroke: "var(--border)" }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                className="text-xs"
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: "var(--border)" }}
                axisLine={{ stroke: "var(--border)" }}
                domain={[0, "dataMax"]}
                label={{
                  value: "Movies",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 12 },
                }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(value, payload) => {
                      if (payload && payload[0]) {
                        return new Date(
                          payload[0].payload.fullDate
                        ).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        });
                      }
                      return value;
                    }}
                  />
                }
              />
              <Bar
                dataKey="total"
                fill="var(--color-total)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>

          {/* Summary */}
          {barData.length > 0 && (
            <div className="text-sm text-foreground/70 font-medium text-center py-2 bg-muted/30 rounded-md">
              Showing data from {barData[0]?.date} to{" "}
              {barData[barData.length - 1]?.date} ({barData.length} day
              {barData.length > 1 ? "s" : ""})
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
