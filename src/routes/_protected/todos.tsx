import { createFileRoute } from "@tanstack/react-router";
import TodoForm from "@/src/features/todos/components/todo-form";
import TodoProgressHeader from "@/src/features/todos/components/todo-progress-header";
import TodoFocusCard from "@/src/features/todos/components/todo-focus-card";
import TodoQueueList from "@/src/features/todos/components/todo-queue-list";
import { TodosChart } from "@/src/features/todos/components/todos-charts";
import TodoInsights from "@/src/features/todos/components/todos-insights";
import TodoStoreProvider from "@/src/features/todos/components/todo-store-provider";
import { getAllTodosByUserFn } from "@/src/server/todos";

export const Route = createFileRoute("/_protected/todos")({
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
      <div className="h-full overflow-y-auto overflow-x-hidden">
        <div className="mx-auto max-w-xl px-4 py-3 space-y-4 lg:max-w-6xl lg:p-6 lg:grid lg:grid-cols-[minmax(0,540px)_1fr] lg:gap-6 lg:space-y-0 lg:items-start">
          {/* Primary Focus Column (Mobile-First) */}
          <div className="space-y-4">
            <TodoProgressHeader />
            <TodoForm />
            <TodoFocusCard />
            <TodoQueueList />
          </div>

          {/* Desktop Insights & Chart Column */}
          <aside className="hidden lg:block space-y-4">
            <TodoInsights />
            <TodosChart />
          </aside>
        </div>
      </div>
    </TodoStoreProvider>
  );
}
