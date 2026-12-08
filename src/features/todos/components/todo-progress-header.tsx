"use client";

import { useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import { useTodoStore } from "./todo-store-provider";
import { deriveTodoQueue } from "../utils/queue";
import TodoInsightsDrawer from "./todo-insights-drawer";

const RING_RADIUS = 25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function TodoProgressHeader() {
  const todos = useTodoStore((state) => state.todos);
  const focusedId = useTodoStore((state) => state.focusedId);
  const deferredIds = useTodoStore((state) => state.deferredIds);

  const { completedToday, totalForToday, progressPercent } = useMemo(
    () => deriveTodoQueue(todos, focusedId, deferredIds),
    [todos, focusedId, deferredIds]
  );

  const strokeDashoffset =
    RING_CIRCUMFERENCE - (progressPercent / 100) * RING_CIRCUMFERENCE;

  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Daily Progress Ring */}
        <div
          className="relative flex h-16 w-16 shrink-0 items-center justify-center"
          aria-label={`Daily progress ${progressPercent}%`}
        >
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="5.5"
              className="text-muted-foreground/20"
            />
            <circle
              cx="32"
              cy="32"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="text-primary transition-all duration-500 ease-out"
            />
          </svg>
          <span className="absolute text-xs font-bold tabular-nums">
            {progressPercent}%
          </span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold tracking-tight truncate">
              Today&apos;s Focus
            </h1>
            {completedToday.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                <CheckCircle2 className="h-3 w-3" />
                {completedToday.length}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {totalForToday === 0
              ? "Ready when you are"
              : `${completedToday.length} of ${totalForToday} completed`}
          </p>
        </div>
      </div>

      {/* Mobile/Tablet Insights Trigger */}
      <div className="lg:hidden">
        <TodoInsightsDrawer />
      </div>
    </header>
  );
}
