import { createFileRoute } from "@tanstack/react-router";
import ExerciseStoreProvider from "@/src/features/exercise/components/exercise-store-provider";
import ExerciseSidebar from "@/src/features/exercise/components/exercise-sidebar";
import ExerciseDashboard from "@/src/features/exercise/components/exercise-dashboard";
import AddExerciseDialog from "@/src/features/exercise/components/add-exercise-dialog";
import ExerciseInsightsDrawer from "@/src/features/exercise/components/exercise-insights-drawer";
import { getExercisePageDataFn } from "@/src/server/exercise";

export const Route = createFileRoute("/_protected/exercise")({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: typeof search.tab === "string" ? search.tab : undefined,
  }),
  loader: async () => {
    return getExercisePageDataFn();
  },
  component: ExercisePage,
});

function ExercisePage() {
  const { exercises, logs } = Route.useLoaderData();

  return (
    <div className="w-full max-w-xl md:max-w-7xl flex flex-col md:flex-row h-[calc(100dvh-4rem)] md:min-h-[calc(100vh-4rem)] overflow-hidden">
      <ExerciseStoreProvider initialExercises={exercises} initialLogs={logs}>
        {/* Mobile View: Persistent Selector + Direct Log Session + Insights Drawer */}
        <div className="flex md:hidden flex-col w-full h-full overflow-y-auto">
          <div className="p-3 border-b bg-background sticky top-0 z-10 space-y-2.5 flex-shrink-0">
            <div className="flex justify-between items-center px-1">
              <h1 className="text-lg font-bold tracking-tight">Exercises</h1>
              <div className="flex items-center gap-2">
                <ExerciseInsightsDrawer />
                <AddExerciseDialog />
              </div>
            </div>
            <ExerciseSidebar />
          </div>

          <div className="p-3">
            <ExerciseDashboard view="activity" />
          </div>
        </div>

        {/* Desktop View: Sidebar + Hub */}
        <div className="hidden md:flex w-full">
          <aside className="h-full w-72 flex-shrink-0 flex flex-col gap-3 p-3 border-r">
            <div className="flex justify-between items-center px-1">
              <h1 className="text-lg font-bold tracking-tight">Exercises</h1>
              <AddExerciseDialog />
            </div>
            <ExerciseSidebar />
          </aside>

          <main className="h-full flex-1 p-3">
            <ExerciseDashboard />
          </main>
        </div>
      </ExerciseStoreProvider>
    </div>
  );
}
