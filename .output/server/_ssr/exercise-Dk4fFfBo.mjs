import { createServerFn } from "./server.mjs";
import { g as getUser, d as db, e as exercises, a as exerciseLogs } from "./index-J3cvq1eR.mjs";
import { c as createServerRpc } from "./createServerRpc-aBSliX1R.mjs";
import "../_libs/react.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { e as eq, d as desc, i as inArray, a as and } from "../_libs/drizzle-orm.mjs";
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
const getExercisePageDataFn_createServerFn_handler = createServerRpc({
  id: "0f595d4d9553e97b5e8118a63d36984ebb571b3745cfe02e7f689106033376ec",
  name: "getExercisePageDataFn",
  filename: "src/server/exercise.ts"
}, (opts) => getExercisePageDataFn.__executeServer(opts));
const getExercisePageDataFn = createServerFn({
  method: "GET"
}).handler(getExercisePageDataFn_createServerFn_handler, async () => {
  const user = await getUser();
  if (!user) return {
    exercises: [],
    logs: []
  };
  const userExercises = await db.select().from(exercises).where(eq(exercises.userId, user.id)).orderBy(desc(exercises.createdAt));
  if (userExercises.length === 0) {
    return {
      exercises: userExercises,
      logs: []
    };
  }
  const exerciseIds = userExercises.map((e) => e.id);
  const logs = await db.select().from(exerciseLogs).where(inArray(exerciseLogs.exerciseId, exerciseIds)).orderBy(desc(exerciseLogs.createdAt));
  return {
    exercises: userExercises,
    logs
  };
});
const addExerciseFn_createServerFn_handler = createServerRpc({
  id: "78a82566b89157d85a4182ff5bb7760dd56d43b478f6e6d2b002963e4374e190",
  name: "addExerciseFn",
  filename: "src/server/exercise.ts"
}, (opts) => addExerciseFn.__executeServer(opts));
const addExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(addExerciseFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    error: "Unauthorized"
  };
  const [newExercise] = await db.insert(exercises).values({
    name: data.name,
    type: data.type,
    sets: data.sets,
    goal: data.goal,
    durationUnit: data.durationUnit,
    userId: user.id
  }).returning();
  return {
    success: true,
    data: newExercise
  };
});
const addExerciseLogFn_createServerFn_handler = createServerRpc({
  id: "8228224c886d201a870a593972bb4208ca4e0699313d0f47a48024a202e7cb6c",
  name: "addExerciseLogFn",
  filename: "src/server/exercise.ts"
}, (opts) => addExerciseLogFn.__executeServer(opts));
const addExerciseLogFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(addExerciseLogFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    error: "Unauthorized"
  };
  const [ownedExercise] = await db.select({
    id: exercises.id
  }).from(exercises).where(and(eq(exercises.id, data.exercise_id), eq(exercises.userId, user.id))).limit(1);
  if (!ownedExercise) {
    return {
      success: false,
      error: "Exercise not found"
    };
  }
  await db.insert(exerciseLogs).values({
    exerciseId: data.exercise_id,
    values: data.values
  });
  return {
    success: true
  };
});
const updateExerciseFn_createServerFn_handler = createServerRpc({
  id: "365e4acbd8bf166beeed5f2f6a070a984a105d30b31eed084a7d82ee0b37ac4f",
  name: "updateExerciseFn",
  filename: "src/server/exercise.ts"
}, (opts) => updateExerciseFn.__executeServer(opts));
const updateExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(updateExerciseFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    error: "Unauthorized"
  };
  await db.update(exercises).set({
    name: data.name,
    type: data.type,
    sets: data.sets,
    goal: data.goal,
    durationUnit: data.type === "duration" ? data.durationUnit : null
  }).where(and(eq(exercises.id, data.id), eq(exercises.userId, user.id)));
  return {
    success: true
  };
});
const deleteExerciseFn_createServerFn_handler = createServerRpc({
  id: "06e2f93b7a16d3c8599bb9ae444041e8f0d08be1ad7e36ac9f4daea7f63c2e67",
  name: "deleteExerciseFn",
  filename: "src/server/exercise.ts"
}, (opts) => deleteExerciseFn.__executeServer(opts));
const deleteExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteExerciseFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    error: "Unauthorized"
  };
  await db.delete(exercises).where(and(eq(exercises.id, data.id), eq(exercises.userId, user.id)));
  return {
    success: true
  };
});
export {
  addExerciseFn_createServerFn_handler,
  addExerciseLogFn_createServerFn_handler,
  deleteExerciseFn_createServerFn_handler,
  getExercisePageDataFn_createServerFn_handler,
  updateExerciseFn_createServerFn_handler
};
