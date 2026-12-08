import { createServerFn } from "./server.mjs";
import { g as getUser, d as db, t as todos } from "./index-J3cvq1eR.mjs";
import { c as createServerRpc } from "./createServerRpc-aBSliX1R.mjs";
import "../_libs/react.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { e as eq, d as desc, a as and } from "../_libs/drizzle-orm.mjs";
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
const getAllTodosByUserFn_createServerFn_handler = createServerRpc({
  id: "0ae396617c8cdc738d0938b197c38c288bbbf132992abd9c49632bbbc751abb5",
  name: "getAllTodosByUserFn",
  filename: "src/server/todos.ts"
}, (opts) => getAllTodosByUserFn.__executeServer(opts));
const getAllTodosByUserFn = createServerFn({
  method: "GET"
}).handler(getAllTodosByUserFn_createServerFn_handler, async () => {
  const user = await getUser();
  if (!user) return [];
  return db.select().from(todos).where(eq(todos.userId, user.id)).orderBy(desc(todos.createdAt));
});
const addTodoFn_createServerFn_handler = createServerRpc({
  id: "3350165972b9c8c7ae8cb3f60be0e79a48582c4aad28ada794ce214df36de913",
  name: "addTodoFn",
  filename: "src/server/todos.ts"
}, (opts) => addTodoFn.__executeServer(opts));
const addTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(addTodoFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  const [newTodo] = await db.insert(todos).values({
    id: crypto.randomUUID(),
    title: data.title,
    userId: user.id
  }).returning();
  return {
    success: true,
    message: "Todo created successfully.",
    data: newTodo
  };
});
const editTodoFn_createServerFn_handler = createServerRpc({
  id: "aa0388410df89d2a7ab2229d802c5223396cf2f6a37a62415c96b60db7772697",
  name: "editTodoFn",
  filename: "src/server/todos.ts"
}, (opts) => editTodoFn.__executeServer(opts));
const editTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(editTodoFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.update(todos).set({
    title: data.title,
    userId: user.id
  }).where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));
  return {
    success: true
  };
});
const deleteTodoFn_createServerFn_handler = createServerRpc({
  id: "a1ceab6aae809cdc7d07821f3e5172b9acb23e84baad0b1372cdf9731ceaa8bf",
  name: "deleteTodoFn",
  filename: "src/server/todos.ts"
}, (opts) => deleteTodoFn.__executeServer(opts));
const deleteTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteTodoFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.delete(todos).where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));
  return {
    success: true
  };
});
const toggleTodoCompletionFn_createServerFn_handler = createServerRpc({
  id: "2bbd38d8835dbdcc367b2030fede8e337b7b90827fbd6390f8979464fd5a4126",
  name: "toggleTodoCompletionFn",
  filename: "src/server/todos.ts"
}, (opts) => toggleTodoCompletionFn.__executeServer(opts));
const toggleTodoCompletionFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(toggleTodoCompletionFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.update(todos).set({
    isCompleted: data.isCompleted,
    completedAt: data.isCompleted ? /* @__PURE__ */ new Date() : null
  }).where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));
  return {
    success: true
  };
});
const toggleTodoArchiveFn_createServerFn_handler = createServerRpc({
  id: "710e43a766c6c0627d08b0fe336aa3d343e0fe0e75480e4346bd5932ecf7449c",
  name: "toggleTodoArchiveFn",
  filename: "src/server/todos.ts"
}, (opts) => toggleTodoArchiveFn.__executeServer(opts));
const toggleTodoArchiveFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(toggleTodoArchiveFn_createServerFn_handler, async ({
  data
}) => {
  const user = await getUser();
  if (!user) return {
    success: false,
    message: "You're not logged in!"
  };
  await db.update(todos).set({
    isArchived: data.isArchived
  }).where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));
  return {
    success: true
  };
});
export {
  addTodoFn_createServerFn_handler,
  deleteTodoFn_createServerFn_handler,
  editTodoFn_createServerFn_handler,
  getAllTodosByUserFn_createServerFn_handler,
  toggleTodoArchiveFn_createServerFn_handler,
  toggleTodoCompletionFn_createServerFn_handler
};
