"use client";

import { useEffect, useState } from "react";
import { Label, Pie, PieChart, Sector } from "recharts";
import type { PieSectorDataItem } from "recharts/types/polar/Pie";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dashboardService } from "@/service/dashboard";
import type { ChartData } from "@/service/dashboard";

interface GenreBreakdownProps {
  startDate?: string;
  endDate?: string;
}

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function GenreBreakdown({ startDate, endDate }: GenreBreakdownProps) {
  const id = "genre-breakdown";
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState<string>("");

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getCharts(startDate, endDate);
        setChartData(data);

        if (data.genrePie.length > 0) {
          setActiveGenre(data.genrePie[0].genre);
        }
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
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Genre Distribution</CardTitle>
          <CardDescription>Loading...</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <div className="text-muted-foreground">Loading chart data...</div>
        </CardContent>
      </Card>
    );
  }

  const pieData = chartData.genrePie.map((item, index) => ({
    genre: item.genre,
    total: item.total,
    fill: COLORS[index % COLORS.length],
  }));

  const totalMovies = pieData.reduce((sum, item) => sum + item.total, 0);

  const chartConfig = pieData.reduce(
    (config, item) => {
      config[item.genre] = {
        label: item.genre,
        color: item.fill,
      };
      return config;
    },
    {} as Record<string, { label: string; color: string }>
  );

  const activeIndex = pieData.findIndex((item) => item.genre === activeGenre);
  const activeData = pieData[activeIndex] || pieData[0];

  return (
    <Card data-chart={id} className="flex flex-col">
      <ChartStyle id={id} config={chartConfig} />
      <CardHeader className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 pb-2">
        <div>
          <CardTitle>Genre Distribution</CardTitle>
          <CardDescription>Movies by genre category</CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={activeGenre} onValueChange={setActiveGenre}>
            <SelectTrigger
              className="w-[175px] rounded-lg"
              aria-label="Select a genre"
            >
              <SelectValue placeholder="Select genre" />
            </SelectTrigger>
            <SelectContent align="end" className="rounded-lg max-h-[300px]">
              {pieData.map((item) => (
                <SelectItem
                  key={item.genre}
                  value={item.genre}
                  className="rounded-md [&_span]:flex cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    {item.genre}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 justify-center pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {/* Pie Chart */}
          <div className="flex justify-center">
            <ChartContainer
              id={id}
              config={chartConfig}
              className="mx-auto aspect-square w-full max-w-[300px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={pieData}
                  dataKey="total"
                  nameKey="genre"
                  innerRadius={60}
                  strokeWidth={5}
                  activeShape={({
                    outerRadius = 0,
                    ...props
                  }: PieSectorDataItem) => (
                    <g>
                      <Sector {...props} outerRadius={outerRadius + 10} />
                      <Sector
                        {...props}
                        outerRadius={outerRadius + 25}
                        innerRadius={outerRadius + 12}
                      />
                    </g>
                  )}
                  onMouseEnter={(_, index) =>
                    setActiveGenre(pieData[index].genre)
                  }
                >
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        const percentage = (
                          (activeData.total / totalMovies) *
                          100
                        ).toFixed(1);
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy}
                              className="fill-foreground text-3xl font-bold"
                            >
                              {activeData.total}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 24}
                              className="fill-muted-foreground text-sm"
                            >
                              {percentage}%
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          </div>

          {/* Genre List - Show top 10 */}
          <div className="flex flex-col justify-center space-y-2 max-h-[400px] overflow-y-auto pr-2">
            {pieData.slice(0, 10).map((item) => {
              const isActive = item.genre === activeGenre;
              const percentage = ((item.total / totalMovies) * 100).toFixed(1);

              return (
                <div
                  key={item.genre}
                  className={`flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer ${
                    isActive ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                  onClick={() => setActiveGenre(item.genre)}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="font-medium">{item.genre}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{item.total}</div>
                    <div className="text-sm text-muted-foreground">
                      {percentage}%
                    </div>
                  </div>
                </div>
              );
            })}
            {pieData.length > 10 && (
              <div className="text-center text-sm text-muted-foreground py-2">
                +{pieData.length - 10} more genres
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
