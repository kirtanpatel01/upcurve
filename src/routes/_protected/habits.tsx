import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import HabitList from "@/src/features/habits/components/habit-list";
import ArchivedHabits from "@/src/features/habits/components/archived-habits";
import HabitStoreProvider from "@/src/features/habits/components/habit-store-provider";
import HabitSummaryHeader from "@/src/features/habits/components/habit-summary-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import InsightsRadialChart from "@/src/features/habits/components/insights-radial-chart";
import InsightsAreaChart from "@/src/features/habits/components/insights-area-chart";
import { getHabitsPageDataFn } from "@/src/server/habits";

export const Route = createFileRoute("/_protected/habits")({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: typeof search.tab === "string" ? search.tab : undefined,
  }),
  loader: async () => {
    const today = format(new Date(), "yyyy-MM-dd");
    const data = await getHabitsPageDataFn({ data: { today } });
    return { ...data, today };
  },
  component: HabitsPage,
});

function HabitsPage() {
  const { habits, archivedHabits, executions, historicalStats, today } =
    Route.useLoaderData();

  return (
    <HabitStoreProvider
      initialHabits={habits}
      initialArchivedHabits={archivedHabits}
      initialExecutions={executions}
      historicalStats={historicalStats || []}
      today={today}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:flex-row md:items-start">
        <div className="flex-1 max-w-lg space-y-4">
          <HabitSummaryHeader />
          <HabitList />

          {archivedHabits?.length > 0 && (
            <Accordion type="single" collapsible className="mt-4 border-none">
              <AccordionItem value="archived" className="border-none">
                <AccordionTrigger className="hover:no-underline opacity-60 text-sm">
                  View Archived Habits ({archivedHabits.length})
                </AccordionTrigger>
                <AccordionContent>
                  <ArchivedHabits />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </div>

        <div className="hidden md:block w-full max-w-md 2xl:max-w-lg space-y-4">
          <InsightsRadialChart />
          <InsightsAreaChart />
        </div>
      </div>
    </HabitStoreProvider>
  );
}
