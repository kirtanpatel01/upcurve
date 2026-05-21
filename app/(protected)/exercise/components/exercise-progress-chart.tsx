"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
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
  type ChartConfig,
} from "@/components/ui/chart";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TimeRange } from "../utils";
import { useExerciseStore } from "./exercise-store-provider";
import { formatSeconds } from "../utils";
import { format, subDays, startOfDay, eachDayOfInterval } from "date-fns";

const chartConfig = {
  volume: {
    label: "Volume",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function ExerciseProgressChart() {
  const [range, setRange] = useState<TimeRange>("lastWeek");
  const selectedExercise = useExerciseStore((state) => state.selectedExercise);
  const logs = useExerciseStore((state) => state.logs);

  const { chartData, maxSets } = useMemo(() => {
    if (!selectedExercise) return { chartData: [], maxSets: 0 };

    const exerciseLogs = logs.filter(l => l.exerciseId === selectedExercise.id);
    const now = new Date();
    let startDate: Date;
    let endDate: Date = now;

    switch (range) {
      case "yesterday":
        startDate = startOfDay(subDays(now, 1));
        endDate = startOfDay(now);
        break;
      case "lastWeek":
        startDate = subDays(now, 6);
        break;
      case "lastMonth":
        startDate = subDays(now, 29);
        break;
      default:
        startDate = subDays(now, 6);
    }

    const daysInterval = eachDayOfInterval({ start: startOfDay(startDate), end: startOfDay(endDate) });
    const logMap = new Map<string, number>();
    const detailsMap = new Map<string, number[]>();
    let currentMaxSets = 0;

    exerciseLogs.forEach((log) => {
      const dateKey = format(new Date(log.createdAt), "d MMM");
      const volume = log.values.reduce((a, b) => a + b, 0);
      logMap.set(dateKey, (logMap.get(dateKey) || 0) + volume);

      const existingDetails = detailsMap.get(dateKey) || [];
      const newDetails = [...existingDetails, ...log.values];
      detailsMap.set(dateKey, newDetails);
      if (newDetails.length > currentMaxSets) currentMaxSets = newDetails.length;
    });

    const data = daysInterval.map(day => {
      const dateKey = format(day, "d MMM");
      const details = detailsMap.get(dateKey) || [];
      const dayData: any = {
        date: dateKey,
        volume: logMap.get(dateKey) || 0,
        details: details
      };

      details.forEach((val, idx) => {
        dayData[`set${idx}`] = val;
      });

      return dayData;
    });

    return { chartData: data, maxSets: currentMaxSets };
  }, [logs, selectedExercise, range]);

  if (!selectedExercise) return null;

  return (
    <Card className="w-full">
      <CardHeader className="flex justify-between items-center">
        <div className="space-y-1">
          <CardTitle>Activity</CardTitle>
          <CardDescription>
            {range === "yesterday" ? "Yesterday's data" : `Last ${range === "lastWeek" ? "7" : "30"} days`}
          </CardDescription>
        </div>
        <Select value={range} onValueChange={(v: TimeRange) => setRange(v)}>
          <SelectTrigger className="w-[130px] h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="yesterday">Yesterday</SelectItem>
            <SelectItem value="lastWeek">Last 7 Days</SelectItem>
            <SelectItem value="lastMonth">Last 30 Days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground border-2 border-dashed rounded-xl">
            No activity in this period.
          </div>
        ) : (
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={chartData} margin={{ top: 0, bottom: 0, right: 0, left: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                tickFormatter={(value) => value}
              />
              <ChartTooltip
                cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                content={
                  <ChartTooltipContent
                    className="w-auto min-w-[150px] border-[var(--color-volume)]"
                    indicator="dot"
                    labelFormatter={(label) => label}
                    formatter={(value, name, item) => {
                      // All bars in the stack share the same 'payload' for the day.
                      // We hijack the first set's tooltip display to show the aggregate volume.
                      if (name !== 'set0') return null;

                      const payload = item.payload;
                      const details = payload.details as number[];
                      const totalVolume = payload.volume as number;

                      if (!details || details.length === 0) return totalVolume;

                      const isReps = selectedExercise.type === "reps";
                      const unitLabel = isReps ? "reps" : "";

                      if (isReps) {
                        const breakdown = details.join(" + ");
                        return (
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-foreground">
                              {breakdown} = {totalVolume} {unitLabel}
                            </span>
                          </div>
                        );
                      } else {
                        const breakdown = details.map(v => `${v}s`).join(" + ");
                        const formattedValue = formatSeconds(totalVolume);
                        return (
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-foreground">
                              {breakdown} = {totalVolume}s = {formattedValue}
                            </span>
                          </div>
                        );
                      }
                    }}
                  />
                }
              />

              {Array.from({ length: maxSets }).map((_, i) => (
                <Bar
                  key={`set${i}`}
                  dataKey={`set${i}`}
                  stackId="a"
                  fill={`var(--chart-${(i % 5) + 1})`}
                  radius={i === maxSets - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                />
              ))}
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
