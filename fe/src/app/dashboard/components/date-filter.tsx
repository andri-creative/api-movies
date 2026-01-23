"use client";

import { useState, useEffect } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface DateFilterProps {
  onFilterChange: (startDate: string, endDate: string) => void;
}

type FilterPreset = "7days" | "30days" | "90days" | "all";

export function DateFilter({ onFilterChange }: DateFilterProps) {
  const [activePreset, setActivePreset] = useState<FilterPreset>("30days");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  // 🎯 Calculate date for presets
  const getPresetDates = (preset: FilterPreset) => {
    const end = new Date();
    let start = new Date();

    switch (preset) {
      case "7days":
        start.setDate(end.getDate() - 7);
        break;
      case "30days":
        start.setDate(end.getDate() - 30);
        break;
      case "90days":
        start.setDate(end.getDate() - 90);
        break;
      case "all":
        return { start: "", end: "" };
    }

    return {
      start: start.toISOString().split("T")[0],
      end: end.toISOString().split("T")[0],
    };
  };

  const handlePresetClick = (preset: FilterPreset) => {
    setActivePreset(preset);
    setShowCustom(false);
    const { start, end } = getPresetDates(preset);
    onFilterChange(start, end);
  };

  const handleCustomApply = () => {
    if (startDate && endDate) {
      setActivePreset("30days");
      onFilterChange(startDate, endDate);
    }
  };

  const formatDateDisplay = () => {
    const { start, end } = getPresetDates(activePreset);
    if (!start || !end) return "All Time";

    const startFormatted = new Date(start).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
    const endFormatted = new Date(end).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Dashboard Overview</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Calendar className="h-4 w-4" />
              {formatDateDisplay()}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCustom(!showCustom)}
            className="gap-2"
          >
            Custom Range
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                showCustom ? "rotate-180" : ""
              }`}
            />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Preset Buttons */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Button
            variant={activePreset === "7days" ? "default" : "outline"}
            size="sm"
            onClick={() => handlePresetClick("7days")}
          >
            Last 7 Days
          </Button>
          <Button
            variant={activePreset === "30days" ? "default" : "outline"}
            size="sm"
            onClick={() => handlePresetClick("30days")}
          >
            Last 30 Days
          </Button>
          <Button
            variant={activePreset === "90days" ? "default" : "outline"}
            size="sm"
            onClick={() => handlePresetClick("90days")}
          >
            Last 90 Days
          </Button>
          <Button
            variant={activePreset === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => handlePresetClick("all")}
          >
            All Time
          </Button>
        </div>

        {/* Custom Date Range */}
        {showCustom && (
          <div className="mt-4 p-4 border rounded-lg bg-muted/50">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-background text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-background text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowCustom(false);
                  setStartDate("");
                  setEndDate("");
                }}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleCustomApply}
                disabled={!startDate || !endDate}
              >
                Apply Filter
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
