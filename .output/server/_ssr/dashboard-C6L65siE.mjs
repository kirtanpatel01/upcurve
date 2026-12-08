import { createServerFn } from "./server.mjs";
import { g as getUser, d as db, t as todos, h as habits, b as habitExecutions, e as exercises, a as exerciseLogs } from "./index-J3cvq1eR.mjs";
import { c as createServerRpc } from "./createServerRpc-aBSliX1R.mjs";
import "../_libs/react.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { f as format, s as subDays, a as startOfDay } from "../_libs/date-fns.mjs";
import { a as and, e as eq, d as desc, s as gte, w as sql } from "../_libs/drizzle-orm.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:async_hooks";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/noble__ciphers.mjs";
import "../_libs/zod.mjs";
import "../_libs/noble__hashes.mjs";
import "../_libs/kysely.mjs";
import "../_libs/jose.mjs";
import "../_libs/defu.mjs";
import "../_libs/better-auth__telemetry.mjs";
import "../_libs/better-fetch__fetch.mjs";
import "../_libs/rou3.mjs";
import "../_libs/postgres.mjs";
import "os";
import "fs";
import "net";
import "tls";
import "perf_hooks";
const getDashboardDataFn_createServerFn_handler = createServerRpc({
  id: "faad2eb9e15ce3e5565ae77f736cc0b1c1db7c9acdea9ebd2818861f421f44ab",
  name: "getDashboardDataFn",
  filename: "src/server/dashboard.ts"
}, (opts) => getDashboardDataFn.__executeServer(opts));
const getDashboardDataFn = createServerFn({
  method: "GET"
}).handler(getDashboardDataFn_createServerFn_handler, async () => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "Unauthorized"
  };
  const todayStr = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  const ninetyDaysAgo = subDays(/* @__PURE__ */ new Date(), 365);
  const activeTodos = await db.select().from(todos).where(and(eq(todos.userId, user.id), eq(todos.isArchived, false))).orderBy(desc(todos.createdAt));
  const userHabits = await db.select().from(habits).where(and(eq(habits.userId, user.id), eq(habits.isArchived, false)));
  const todayExecutions = await db.select().from(habitExecutions).innerJoin(habits, eq(habits.id, habitExecutions.habitId)).where(and(eq(habits.userId, user.id), eq(habitExecutions.date, todayStr)));
  const userExercises = await db.select().from(exercises).where(and(eq(exercises.userId, user.id), eq(exercises.isArchived, false)));
  const todayLogs = await db.select().from(exerciseLogs).innerJoin(exercises, eq(exercises.id, exerciseLogs.exerciseId)).where(and(eq(exercises.userId, user.id), gte(exerciseLogs.createdAt, startOfDay(/* @__PURE__ */ new Date()))));
  const habitStats = await db.select({
    date: habitExecutions.date,
    count: sql`count(${habitExecutions.id})`
  }).from(habitExecutions).innerJoin(habits, eq(habits.id, habitExecutions.habitId)).where(and(eq(habits.userId, user.id), eq(habitExecutions.completed, true))).groupBy(habitExecutions.date);
  const todoStats = await db.select({
    date: sql`to_char(${todos.completedAt}, 'YYYY-MM-DD')`,
    count: sql`count(${todos.id})`
  }).from(todos).where(and(eq(todos.userId, user.id), eq(todos.isCompleted, true), gte(todos.completedAt, ninetyDaysAgo))).groupBy(sql`to_char(${todos.completedAt}, 'YYYY-MM-DD')`);
  const exerciseStats = await db.select({
    date: sql`to_char(${exerciseLogs.createdAt}, 'YYYY-MM-DD')`,
    count: sql`count(${exerciseLogs.id})`
  }).from(exerciseLogs).innerJoin(exercises, eq(exercises.id, exerciseLogs.exerciseId)).where(and(eq(exercises.userId, user.id), gte(exerciseLogs.createdAt, ninetyDaysAgo))).groupBy(sql`to_char(${exerciseLogs.createdAt}, 'YYYY-MM-DD')`);
  return {
    success: true,
    data: {
      todos: activeTodos,
      habits: userHabits,
      habitExecutions: todayExecutions.map((e) => ({
        ...e.habit_executions
      })),
      exercises: userExercises,
      exerciseLogs: todayLogs.map((l) => ({
        ...l.exercise_logs
      })),
      heatmap: {
        habits: habitStats,
        todos: todoStats,
        exercises: exerciseStats
      }
    }
  };
});
export {
  getDashboardDataFn_createServerFn_handler
};
