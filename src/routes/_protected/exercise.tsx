import { createFileRoute } from "@tanstack/react-router";
import ExerciseStoreProvider from "@/src/features/exercise/components/exercise-store-provider";
import ExerciseSidebar from "@/src/features/exercise/components/exercise-sidebar";
import ExerciseDashboard from "@/src/features/exercise/components/exercise-dashboard";
import AddExerciseDialog from "@/src/features/exercise/components/add-exercise-dialog";
import ExerciseTabs from "@/src/features/exercise/components/exercise-tabs";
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
        {/* Mobile View: Persistent Selector + Tabs */}
        <div className="flex md:hidden flex-col w-full h-full overflow-hidden">
          {/* Top Persistent Exercise Selector */}
          <div className="p-3 border-b bg-background sticky top-0 z-10 space-y-2 flex-shrink-0">
            <div className="flex justify-between items-center px-1">
              <h1 className="text-lg font-bold tracking-tight">Exercises</h1>
              <AddExerciseDialog />
            </div>
            <ExerciseSidebar />
          </div>

          {/* Activity / Insights Tabs */}
          <ExerciseTabs />
        </div>

        {/* Desktop View: Sidebar + Hub */}
        <div className="hidden md:flex w-full">
          {/* Left Sidebar */}
          <aside className="h-full w-72 flex-shrink-0 flex flex-col gap-3 p-3 border-r">
            <div className="flex justify-between items-center px-1">
              <h1 className="text-lg font-bold tracking-tight">Exercises</h1>
              <AddExerciseDialog />
            </div>
            <ExerciseSidebar />
          </aside>

          {/* Right Active Hub */}
          <main className="h-full flex-1 p-3">
            <ExerciseDashboard />
          </main>
        </div>
      </ExerciseStoreProvider>
    </div>
  );
}
