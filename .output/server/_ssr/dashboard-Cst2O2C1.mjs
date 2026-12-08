import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { Route$2 as Route$a, cn } from "./router-DE4e1ZQg.mjs";
import { T as TooltipProvider, a as Tooltip, b as TooltipTrigger, c as TooltipContent } from "./tooltip-B-6HiaKk.mjs";
import "../_libs/sonner.mjs";
import "../_libs/next-themes.mjs";
import "./server.mjs";
import "./index-J3cvq1eR.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { a as ListTodo, B as Brain, D as Dumbbell, A as ArrowRight, c as CircleCheck, F as Flame } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { s as subDays, e as eachDayOfInterval, i as isSameDay, b as eachMonthOfInterval, c as startOfMonth, f as format } from "../_libs/date-fns.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "node:async_hooks";
import "../_libs/zod.mjs";
import "../_libs/rou3.mjs";
import "../_libs/better-fetch__fetch.mjs";
import "../_libs/jose.mjs";
import "../_libs/noble__ciphers.mjs";
import "../_libs/noble__hashes.mjs";
import "../_libs/kysely.mjs";
import "../_libs/defu.mjs";
import "../_libs/better-auth__telemetry.mjs";
import "../_libs/drizzle-orm.mjs";
import "../_libs/postgres.mjs";
import "os";
import "fs";
import "net";
import "tls";
import "perf_hooks";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/radix-ui__react-tooltip.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
function SmartNudge({ userName, todoCount, habitCount }) {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  let greeting = "Good morning";
  if (hour >= 12 && hour < 17) greeting = "Good afternoon";
  if (hour >= 17) greeting = "Good evening";
  let message = "Let's make today count.";
  if (todoCount > 5) message = `You've got ${todoCount} tasks on your plate today. One at a time.`;
  else if (todoCount === 0 && habitCount > 0) message = "All todos cleared! Focus on your habits now.";
  else if (habitCount === 0 && todoCount === 0) message = "Clean slate. What's the next big move?";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold tracking-tight text-foreground", children: [
      greeting,
      ", ",
      userName,
      "."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: message })
  ] });
}
function FlowScore({ score }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - score / 100 * circumference;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center justify-center p-3 bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden group w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-48 h-48", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-full h-full -rotate-90", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "96",
            cy: "96",
            r: radius,
            stroke: "currentColor",
            strokeWidth: "12",
            fill: "transparent",
            className: "text-muted/20"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.circle,
          {
            cx: "96",
            cy: "96",
            r: radius,
            stroke: "url(#flowGradient)",
            strokeWidth: "12",
            strokeLinecap: "round",
            fill: "transparent",
            strokeDasharray: circumference,
            initial: { strokeDashoffset: circumference },
            animate: { strokeDashoffset: offset },
            transition: { duration: 1.5, ease: "easeOut" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "flowGradient", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "var(--primary)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#8b5cf6" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.5 },
            className: "text-3xl font-bold",
            children: Math.round(score)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground", children: "Flow" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-bold text-foreground", children: "Daily Efficiency" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Keep the streak alive." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-x-full top-0 h-full w-1/2 z-10 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-[shine_1s_ease-in-out]" })
  ] });
}
function FlowScoreDetails({ stats }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-card border border-border/50 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: "Habits (40%)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          stats.habits.completed,
          " of ",
          stats.habits.total,
          " rituals done"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary", children: [
        stats.habits.total > 0 ? Math.round(stats.habits.completed / stats.habits.total * 40) : 40,
        " pts"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-card border border-border/50 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: "Todos (30%)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          stats.todos.completed,
          " of ",
          stats.todos.total,
          " tasks completed"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary", children: [
        stats.todos.total > 0 ? Math.round(stats.todos.completed / stats.todos.total * 30) : 30,
        " pts"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-card border border-border/50 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: "Exercises (30%)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          stats.exercises.completed,
          " of ",
          stats.exercises.total,
          " workouts logged"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary", children: [
        stats.exercises.total > 0 ? Math.round(stats.exercises.completed / stats.exercises.total * 30) : 30,
        " pts"
      ] })
    ] })
  ] });
}
function DailyBigThree({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-3", children: items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex-1 flex items-center gap-3 p-3 bg-card border border-border/50 rounded-xl transition-all",
        item.completed && "opacity-60 bg-muted/20"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn(
          "flex-shrink-0 p-2 rounded-lg bg-muted/50",
          item.type === "todo" && item.completed && "text-primary",
          item.type === "habit" && item.completed && "text-orange-500",
          item.type === "exercise" && item.completed && "text-blue-500"
        ), children: [
          item.type === "todo" && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18 }),
          item.type === "habit" && /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 18 }),
          item.type === "exercise" && /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { size: 18 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: cn(
            "font-bold text-sm truncate",
            item.completed && "text-muted-foreground line-through decoration-1"
          ), children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground truncate", children: item.completed ? "Done" : item.status })
        ] })
      ]
    },
    idx
  )) });
}
function ConsistencyHeatmap({ data }) {
  const endDate = /* @__PURE__ */ new Date();
  const startDate = subDays(endDate, 365);
  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const getHeatColor = (day) => {
    const dateStr = format(day, "yyyy-MM-dd");
    const habitCount = data.habits.find((h) => h.date === dateStr)?.count || 0;
    const todoCount = data.todos.find((t) => t.date === dateStr)?.count || 0;
    const exerciseCount = data.exercises.find((e) => e.date === dateStr)?.count || 0;
    const count = habitCount + todoCount + exerciseCount;
    if (count === 0) return "bg-muted/30";
    if (count < 3) return "bg-primary/30";
    if (count < 6) return "bg-primary/60";
    return "bg-primary";
  };
  const weeks = [];
  let currentWeek = [];
  days.forEach((day) => {
    currentWeek.push(day);
    if (day.getDay() === 6 || isSameDay(day, endDate)) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  const months = eachMonthOfInterval({ start: startDate, end: endDate });
  const monthLabels = months.map((month) => {
    const firstDay = startOfMonth(month);
    const weekIndex = weeks.findIndex((week) => week.some((day) => isSameDay(day, firstDay)));
    if (weekIndex === -1) return null;
    return { label: format(month, "MMM"), weekIndex };
  }).filter(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-card border border-border/50 rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-muted-foreground", children: "Activity Rhythm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Last 12 Months" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-hide pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[700px] flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-4 text-[10px] text-muted-foreground font-medium mb-1", children: monthLabels.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute",
            style: { left: `${(m?.weekIndex || 0) * 12.5}px` },
            children: m?.label
          },
          idx
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 pr-2 pt-[1px] text-[9px] text-muted-foreground leading-[12px] h-[100px] justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Wed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fri" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipProvider, { delayDuration: 0, children: weeks.map((week, wIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            wIdx === 0 && week.length < 7 && Array.from({ length: 7 - week.length }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5" }, `empty-${i}`)),
            week.map((day, dIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Tooltip, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(
                "w-2.5 h-2.5 rounded-[1px] transition-all hover:scale-125 hover:ring-1 hover:ring-primary/50",
                getHeatColor(day)
              ) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TooltipContent, { side: "top", className: "text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: format(day, "MMM d, yyyy") }) })
            ] }, dIdx))
          ] }, wIdx)) }) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-end gap-2 text-[10px] text-muted-foreground font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Less" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 bg-muted/30 rounded-[1px]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 bg-primary/30 rounded-[1px]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 bg-primary/60 rounded-[1px]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 bg-primary rounded-[1px]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "More" })
      ] })
    ] })
  ] });
}
function DashboardPage() {
  const {
    res,
    user
  } = Route$a.useLoaderData();
  if (!res.success || !res.data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[calc(100vh-4rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground italic", children: "Failed to load command center. Please refresh." }) });
  }
  const {
    todos,
    habits,
    habitExecutions,
    exercises,
    exerciseLogs,
    heatmap
  } = res.data;
  const completedTodoCount = todos.filter((t) => t.isCompleted).length;
  const pendingTodos = todos.filter((t) => !t.isCompleted);
  const completedHabitIds = new Set(habitExecutions.filter((e) => e.completed).map((e) => e.habitId));
  const completedHabitCount = completedHabitIds.size;
  const pendingHabits = habits.filter((h) => !completedHabitIds.has(h.id));
  const loggedExerciseIds = new Set(exerciseLogs.map((l) => l.exerciseId));
  const completedExerciseCount = loggedExerciseIds.size;
  const pendingExercises = exercises.filter((e) => !loggedExerciseIds.has(e.id));
  const todoStats = {
    completed: completedTodoCount,
    total: todos.length
  };
  const habitStats = {
    completed: completedHabitCount,
    total: habits.length
  };
  const exerciseStats = {
    completed: completedExerciseCount,
    total: exercises.length
  };
  const todoComp = todoStats.total > 0 ? todoStats.completed / todoStats.total : 1;
  const habitComp = habitStats.total > 0 ? habitStats.completed / habitStats.total : 1;
  const exerciseComp = exerciseStats.total > 0 ? exerciseStats.completed / exerciseStats.total : 1;
  const flowScore = (todoComp * 0.3 + habitComp * 0.4 + exerciseComp * 0.3) * 100;
  const dashboardStats = {
    todos: todoStats,
    habits: habitStats,
    exercises: exerciseStats
  };
  const nextTodo = pendingTodos[0] ?? todos[0];
  const nextHabit = pendingHabits[0] ?? habits[0];
  const nextExercise = pendingExercises[0] ?? exercises[0];
  const bigThreeItems = [{
    type: "todo",
    title: nextTodo ? nextTodo.title : "No active todos",
    status: nextTodo ? nextTodo.isCompleted ? "Completed" : `${pendingTodos.length} remaining` : "Add a task in Todos",
    completed: nextTodo ? nextTodo.isCompleted : false
  }, {
    type: "habit",
    title: nextHabit ? nextHabit.name : "No active habits",
    status: nextHabit ? completedHabitIds.has(nextHabit.id) ? "Done today" : `${pendingHabits.length} left today` : "Add a ritual in Habits",
    completed: nextHabit ? completedHabitIds.has(nextHabit.id) : false
  }, {
    type: "exercise",
    title: nextExercise ? nextExercise.name : "No active exercises",
    status: nextExercise ? loggedExerciseIds.has(nextExercise.id) ? "Logged today" : `${pendingExercises.length} unlogged` : "Add an exercise",
    completed: nextExercise ? loggedExerciseIds.has(nextExercise.id) : false
  }];
  const quickLinks = [{
    to: "/todos",
    label: "Todos",
    meta: `${pendingTodos.length} pending`,
    icon: ListTodo
  }, {
    to: "/habits",
    label: "Habits",
    meta: `${completedHabitCount}/${habits.length} today`,
    icon: Brain
  }, {
    to: "/exercise",
    label: "Exercise",
    meta: `${completedExerciseCount}/${exercises.length} logged`,
    icon: Dumbbell
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 max-w-6xl mx-auto space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmartNudge, { userName: user.name.split(" ")[0], todoCount: pendingTodos.length, habitCount: pendingHabits.length }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlowScore, { score: flowScore }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlowScoreDetails, { stats: dashboardStats })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold tracking-tight text-muted-foreground", children: "Next Focus" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DailyBigThree, { items: bigThreeItems })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: quickLinks.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: item.to, className: "group flex items-center justify-between rounded-xl border bg-card p-3.5 transition-colors hover:bg-muted/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-muted p-2 text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: item.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.meta })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" })
    ] }, item.to)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ConsistencyHeatmap, { data: heatmap })
  ] });
}
export {
  DashboardPage as component
};
