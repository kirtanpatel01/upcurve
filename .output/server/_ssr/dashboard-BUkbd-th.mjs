import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Route$2 as Route$a } from "./router-C25GLkzl.mjs";
import "../_libs/sonner.mjs";
import "../_libs/next-themes.mjs";
import "./server.mjs";
import "./index-J3cvq1eR.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/date-fns.mjs";
import "../_libs/lucide-react.mjs";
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
    exerciseLogs
  } = res.data;
  const todoStats = {
    completed: todos.filter((t) => t.isCompleted).length,
    total: todos.length
  };
  const habitStats = {
    completed: habitExecutions.length,
    total: habits.length
  };
  const exerciseStats = {
    completed: exerciseLogs.length,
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 max-w-7xl space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmartNudge, { userName: user.name.split(" ")[0], todoCount: todos.filter((t) => !t.isCompleted).length, habitCount: habits.length - habitExecutions.length }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FlowScore, { score: flowScore }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FlowScoreDetails, { stats: dashboardStats })
  ] });
}
export {
  DashboardPage as component
};
