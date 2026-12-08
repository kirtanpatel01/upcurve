import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Dumbbell, ListTodo } from "lucide-react";
import { getDashboardDataFn } from "@/src/server/dashboard";
import { SmartNudge } from "@/src/features/dashboard/components/SmartNudge";
import {
  FlowScore,
  FlowScoreDetails,
} from "@/src/features/dashboard/components/FlowScore";
import { DailyBigThree } from "@/src/features/dashboard/components/DailyBigThree";
import { ConsistencyHeatmap } from "@/src/features/dashboard/components/ConsistencyHeatmap";

export const Route = createFileRoute("/_protected/dashboard")({
  loader: async ({ context }) => {
    const res = await getDashboardDataFn();
    return { res, user: context.user };
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { res, user } = Route.useLoaderData();

  if (!res.success || !res.data) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-muted-foreground italic">
          Failed to load command center. Please refresh.
        </p>
      </div>
    );
  }

  const { todos, habits, habitExecutions, exercises, exerciseLogs, heatmap } =
    res.data;

  const completedTodoCount = todos.filter((t) => t.isCompleted).length;
  const pendingTodos = todos.filter((t) => !t.isCompleted);

  const completedHabitIds = new Set(
    habitExecutions.filter((e) => e.completed).map((e) => e.habitId)
  );
  const completedHabitCount = completedHabitIds.size;
  const pendingHabits = habits.filter((h) => !completedHabitIds.has(h.id));

  const loggedExerciseIds = new Set(exerciseLogs.map((l) => l.exerciseId));
  const completedExerciseCount = loggedExerciseIds.size;
  const pendingExercises = exercises.filter(
    (e) => !loggedExerciseIds.has(e.id)
  );

  const todoStats = {
    completed: completedTodoCount,
    total: todos.length,
  };
  const habitStats = {
    completed: completedHabitCount,
    total: habits.length,
  };
  const exerciseStats = {
    completed: completedExerciseCount,
    total: exercises.length,
  };

  const todoComp =
    todoStats.total > 0 ? todoStats.completed / todoStats.total : 1;
  const habitComp =
    habitStats.total > 0 ? habitStats.completed / habitStats.total : 1;
  const exerciseComp =
    exerciseStats.total > 0 ? exerciseStats.completed / exerciseStats.total : 1;
  const flowScore =
    (todoComp * 0.3 + habitComp * 0.4 + exerciseComp * 0.3) * 100;

  const dashboardStats = {
    todos: todoStats,
    habits: habitStats,
    exercises: exerciseStats,
  };

  const nextTodo = pendingTodos[0] ?? todos[0];
  const nextHabit = pendingHabits[0] ?? habits[0];
  const nextExercise = pendingExercises[0] ?? exercises[0];

  const bigThreeItems = [
    {
      type: "todo" as const,
      title: nextTodo ? nextTodo.title : "No active todos",
      status: nextTodo
        ? nextTodo.isCompleted
          ? "Completed"
          : `${pendingTodos.length} remaining`
        : "Add a task in Todos",
      completed: nextTodo ? nextTodo.isCompleted : false,
    },
    {
      type: "habit" as const,
      title: nextHabit ? nextHabit.name : "No active habits",
      status: nextHabit
        ? completedHabitIds.has(nextHabit.id)
          ? "Done today"
          : `${pendingHabits.length} left today`
        : "Add a ritual in Habits",
      completed: nextHabit ? completedHabitIds.has(nextHabit.id) : false,
    },
    {
      type: "exercise" as const,
      title: nextExercise ? nextExercise.name : "No active exercises",
      status: nextExercise
        ? loggedExerciseIds.has(nextExercise.id)
          ? "Logged today"
          : `${pendingExercises.length} unlogged`
        : "Add an exercise",
      completed: nextExercise ? loggedExerciseIds.has(nextExercise.id) : false,
    },
  ];

  const quickLinks = [
    {
      to: "/todos" as const,
      label: "Todos",
      meta: `${pendingTodos.length} pending`,
      icon: ListTodo,
    },
    {
      to: "/habits" as const,
      label: "Habits",
      meta: `${completedHabitCount}/${habits.length} today`,
      icon: Brain,
    },
    {
      to: "/exercise" as const,
      label: "Exercise",
      meta: `${completedExerciseCount}/${exercises.length} logged`,
      icon: Dumbbell,
    },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-5">
      <SmartNudge
        userName={user.name.split(" ")[0]}
        todoCount={pendingTodos.length}
        habitCount={pendingHabits.length}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <FlowScore score={flowScore} />
        <FlowScoreDetails stats={dashboardStats} />
      </div>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-muted-foreground">
          Next Focus
        </h2>
        <DailyBigThree items={bigThreeItems} />
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {quickLinks.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex items-center justify-between rounded-xl border bg-card p-3.5 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-muted p-2 text-foreground">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.meta}</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </section>

      <ConsistencyHeatmap data={heatmap} />
    </div>
  );
}
