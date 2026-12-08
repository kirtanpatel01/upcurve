import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import HabitList from "@/src/features/habits/components/habit-list";
import ArchivedHabits from "@/src/features/habits/components/archived-habits";
import HabitStoreProvider from "@/src/features/habits/components/habit-store-provider";
import HabitTabs from "@/src/features/habits/components/habit-tabs";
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
      {/* Desktop View */}
      <div className="hidden md:flex w-full gap-4 items-start p-4">
        <div className="space-y-4 flex-1 max-w-lg">
          <HabitList />

          {archivedHabits?.length > 0 && (
            <Accordion type="single" collapsible className="mt-8 border-none">
              <AccordionItem value="archived" className="border-none">
                <AccordionTrigger className="hover:no-underline opacity-60 text-sm">
                  View Archived Habits
                </AccordionTrigger>
                <AccordionContent>
                  <ArchivedHabits />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </div>

        <div className="w-full max-w-md 2xl:max-w-lg space-y-4">
          <InsightsRadialChart />
          <InsightsAreaChart />
        </div>
      </div>

      {/* Mobile View */}
      <HabitTabs />
    </HabitStoreProvider>
  );
}
