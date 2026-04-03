"use client"

import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useMemo, useState } from "react"
import { format, subDays } from "date-fns"
import { useTodoStore } from "./todo-store-provider"

const chartConfig = {
  views: {
    label: "Tasks",
  },
  created: {
    label: "Created",
    color: "var(--chart-3)",
  },
  completed: {
    label: "Completed",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function TodosChart() {
  const todos = useTodoStore((state) => state.todos) || [];
  const [timeRange, setTimeRange] = useState("7");
  const [activeChart, setActiveChart] = useState<keyof typeof chartConfig>("created");

  // Dynamically change tick interval based on timescale to keep x-axis clean
  const tickInterval = useMemo(() => {
    if (timeRange === "7") return 0; 
    if (timeRange === "14") return 1; 
    if (timeRange === "30") return 3; 
    return 0;
  }, [timeRange]);

  const chartData = useMemo(() => {
    const days = parseInt(timeRange);
    const lastDays = Array.from({ length: days }).map((_, i) => {
      const date = subDays(new Date(), days - 1 - i);
      return {
        key: format(date, "yyyy-MM-dd"),
        label: format(date, "MMM d"),
      };
    });

    const initialGrouped = lastDays.reduce((acc, { key }) => {
      acc[key] = { completed: 0, created: 0 };
      return acc;
    }, {} as Record<string, { completed: number; created: number }>);

    const grouped = todos.reduce((acc, todo) => {
      const createdKey = format(new Date(todo.createdAt), "yyyy-MM-dd");
      if (acc[createdKey]) {
        acc[createdKey].created += 1;
      }

      if (todo.isCompleted) {
        const completionDate = todo.completedAt ? new Date(todo.completedAt) : new Date(todo.createdAt);
        const completedKey = format(new Date(completionDate), "yyyy-MM-dd");
        if (acc[completedKey]) {
          acc[completedKey].completed += 1;
        }
      }

      return acc;
    }, initialGrouped);

    return lastDays.map(({ key, label }) => ({
      date: label,
      completed: grouped[key].completed,
      created: grouped[key].created,
    }));
  }, [todos, timeRange]);

  const total = useMemo(
    () => ({
      created: chartData.reduce((acc, curr) => acc + curr.created, 0),
      completed: chartData.reduce((acc, curr) => acc + curr.completed, 0),
    }),
    [chartData]
  );

  return (
    <Card className="mt-3 py-3 sm:py-4 xl:py-0">
      <CardHeader className="flex flex-col items-stretch border-b !p-0 xl:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col">
              <CardTitle>Todo Trends</CardTitle>
              <CardDescription>
                Interactive activity history
              </CardDescription>
            </div>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[120px] h-8 text-xs cursor-pointer">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="14">Last 14 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex border-t xl:border-t-0">
          {["created", "completed"].map((key) => {
            const chart = key as keyof typeof chartConfig
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="data-[active=true]:bg-muted/50 flex flex-1 flex-col justify-center gap-1 px-3 sm:px-6 py-3 sm:py-4 text-left even:border-l xl:border-l xl:px-8 xl:py-6 cursor-pointer data-[active=true]:text-primary"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-muted-foreground text-xs">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg leading-none font-bold xl:text-3xl">
                  {total[key as keyof typeof total].toLocaleString()}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-3 sm:px-4 xl:p-6">
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={tickInterval}
              tickFormatter={(value) => value}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent />
              }
            />
            <Bar 
              dataKey={activeChart} 
              fill={`var(--color-${activeChart})`} 
              radius={8}
            >
              <LabelList
                  position="top"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
