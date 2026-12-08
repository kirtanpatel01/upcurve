import { CheckCircle2 } from "lucide-react";
import { useHabitStore } from "./habit-store-provider";
import HabitInsightsDrawer from "./habit-insights-drawer";

export default function HabitSummaryHeader() {
  const habits = useHabitStore((state) => state.activeHabits);
  const executions = useHabitStore((state) => state.executions);

  const completedCount = habits.filter((h) =>
    executions.some((e) => e.habitId === h.id && e.completed)
  ).length;
  const totalCount = habits.length;

  return (
    <header className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="text-base font-semibold tracking-tight truncate">
            Today&apos;s Habits
          </h1>
          {completedCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              <CheckCircle2 className="h-3 w-3" />
              {completedCount}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {totalCount === 0
            ? "Add a daily ritual to get started"
            : `${completedCount} of ${totalCount} completed`}
        </p>
      </div>

      <div className="md:hidden">
        <HabitInsightsDrawer />
      </div>
    </header>
  );
}
