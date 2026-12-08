import { createServerFn } from "./server.mjs";
import { g as getUser, d as db, h as habits, b as habitExecutions } from "./index-J3cvq1eR.mjs";
import { c as createServerRpc } from "./createServerRpc-aBSliX1R.mjs";
import "../_libs/react.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { f as format } from "../_libs/date-fns.mjs";
import { a as and, e as eq, d as desc, w as sql, s as gte, j as asc } from "../_libs/drizzle-orm.mjs";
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
const getHabitsPageDataFn_createServerFn_handler = createServerRpc({
  id: "4b16289ef1a3589c584af5cc5ea7b7588e8b252d353cdcb2ae98c792af98e144",
  name: "getHabitsPageDataFn",
  filename: "src/server/habits.ts"
}, (opts) => getHabitsPageDataFn.__executeServer(opts));
const getHabitsPageDataFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(getHabitsPageDataFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) {
    return {
      habits: [],
      archivedHabits: [],
      executions: [],
      historicalStats: []
    };
  }
  const startDate = /* @__PURE__ */ new Date();
  startDate.setDate(startDate.getDate() - 30);
  const startDateStr = format(startDate, "yyyy-MM-dd");
  const [activeHabits, archivedHabits, executions, historicalStats] = await Promise.all([db.select().from(habits).where(and(eq(habits.userId, user.id), eq(habits.isArchived, false))).orderBy(desc(habits.createdAt)), db.select().from(habits).where(and(eq(habits.userId, user.id), eq(habits.isArchived, true))).orderBy(desc(habits.createdAt)), db.select({
    id: habitExecutions.id,
    habitId: habitExecutions.habitId,
    date: habitExecutions.date,
    completed: habitExecutions.completed
  }).from(habitExecutions).innerJoin(habits, eq(habits.id, habitExecutions.habitId)).where(and(eq(habits.userId, user.id), eq(habitExecutions.date, data.today))), db.select({
    date: habitExecutions.date,
    count: sql`cast(count(${habitExecutions.id}) as int)`
  }).from(habitExecutions).innerJoin(habits, eq(habits.id, habitExecutions.habitId)).where(and(eq(habits.userId, user.id), eq(habitExecutions.completed, true), gte(habitExecutions.date, startDateStr))).groupBy(habitExecutions.date).orderBy(asc(habitExecutions.date))]);
  return {
    habits: activeHabits,
    archivedHabits,
    executions,
    historicalStats
  };
});
const addHabitFn_createServerFn_handler = createServerRpc({
  id: "1b40c7c116153c0a653ac103ea7e3f0bf87180a5bdcc4ad02ea6b0dc825dac88",
  name: "addHabitFn",
  filename: "src/server/habits.ts"
}, (opts) => addHabitFn.__executeServer(opts));
const addHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(addHabitFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.insert(habits).values({
    name: data.name,
    userId: user.id
  });
  return {
    success: true,
    message: "Habit created successfully."
  };
});
const editHabitFn_createServerFn_handler = createServerRpc({
  id: "89b4079b18f8ea48aa29a9994520ce16abeb455c175315a1e7008bea9c3ee24b",
  name: "editHabitFn",
  filename: "src/server/habits.ts"
}, (opts) => editHabitFn.__executeServer(opts));
const editHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(editHabitFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.update(habits).set({
    name: data.name
  }).where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));
  return {
    success: true
  };
});
const deleteHabitFn_createServerFn_handler = createServerRpc({
  id: "7603d9e0789a71b7c819dc221743b4805587412dc0feb288f1423a81edb412b3",
  name: "deleteHabitFn",
  filename: "src/server/habits.ts"
}, (opts) => deleteHabitFn.__executeServer(opts));
const deleteHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteHabitFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.delete(habits).where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));
  return {
    success: true
  };
});
const toggleHabitArchiveFn_createServerFn_handler = createServerRpc({
  id: "4ea47ebd1fd92afe126c1704f14ae1ac224d7d0e3fca8f6628debcb4e92ae60e",
  name: "toggleHabitArchiveFn",
  filename: "src/server/habits.ts"
}, (opts) => toggleHabitArchiveFn.__executeServer(opts));
const toggleHabitArchiveFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(toggleHabitArchiveFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.update(habits).set({
    isArchived: data.isArchived
  }).where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));
  return {
    success: true
  };
});
const toggleHabitExecutionFn_createServerFn_handler = createServerRpc({
  id: "3769878e39a5c11a20675807dddc3db6021d0cf99e69f220ce6a52f8b5f5cd08",
  name: "toggleHabitExecutionFn",
  filename: "src/server/habits.ts"
}, (opts) => toggleHabitExecutionFn.__executeServer(opts));
const toggleHabitExecutionFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(toggleHabitExecutionFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  const [ownedHabit] = await db.select({
    id: habits.id
  }).from(habits).where(and(eq(habits.id, data.habitId), eq(habits.userId, user.id))).limit(1);
  if (!ownedHabit) {
    return {
      success: false,
      message: "Habit not found."
    };
  }
  const existing = await db.select().from(habitExecutions).where(and(eq(habitExecutions.habitId, data.habitId), eq(habitExecutions.date, data.dateStr))).limit(1);
  if (existing.length > 0) {
    await db.update(habitExecutions).set({
      completed: data.completed,
      completedAt: data.completed ? /* @__PURE__ */ new Date() : null
    }).where(eq(habitExecutions.id, existing[0].id));
  } else {
    await db.insert(habitExecutions).values({
      habitId: data.habitId,
      date: data.dateStr,
      completed: data.completed,
      completedAt: data.completed ? /* @__PURE__ */ new Date() : null
    });
  }
  return {
    success: true
  };
});
export {
  addHabitFn_createServerFn_handler,
  deleteHabitFn_createServerFn_handler,
  editHabitFn_createServerFn_handler,
  getHabitsPageDataFn_createServerFn_handler,
  toggleHabitArchiveFn_createServerFn_handler,
  toggleHabitExecutionFn_createServerFn_handler
};
