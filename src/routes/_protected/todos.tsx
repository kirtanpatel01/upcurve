import { createFileRoute } from "@tanstack/react-router";
import TodoList from "@/src/features/todos/components/todo-list";
import { TodosChart } from "@/src/features/todos/components/todos-charts";
import TodoInsights from "@/src/features/todos/components/todos-insights";
import TodoStoreProvider from "@/src/features/todos/components/todo-store-provider";
import TodoTabs from "@/src/features/todos/components/todo-tabs";
import { getAllTodosByUserFn } from "@/src/server/todos";

export const Route = createFileRoute("/_protected/todos")({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: typeof search.tab === "string" ? search.tab : undefined,
  }),
  loader: async () => {
    const initialTodos = await getAllTodosByUserFn();
    return { initialTodos };
  },
  component: TodosPage,
});

function TodosPage() {
  const { initialTodos } = Route.useLoaderData();

  return (
    <TodoStoreProvider initialTodos={initialTodos}>
      {/* Desktop View */}
      <div className="p-4 hidden lg:flex flex-col lg:flex-row gap-4">
        <div className="w-full max-w-lg flex-shrink-0">
          <TodoList />
        </div>

        <div className="w-full max-w-2xl space-y-4">
          <TodoInsights />
          <TodosChart />
        </div>
      </div>

      {/* Mobile View with Persisted Tabs */}
      <TodoTabs />
    </TodoStoreProvider>
  );
}
