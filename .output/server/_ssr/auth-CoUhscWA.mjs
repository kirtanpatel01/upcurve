import { createServerFn } from "./server.mjs";
import { g as getUser } from "./index-J3cvq1eR.mjs";
import { c as createServerRpc } from "./createServerRpc-aBSliX1R.mjs";
import "../_libs/react.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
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
import "../_libs/drizzle-orm.mjs";
import "../_libs/postgres.mjs";
import "os";
import "fs";
import "net";
import "tls";
import "perf_hooks";
import "../_libs/rou3.mjs";
const getUserFn_createServerFn_handler = createServerRpc({
  id: "a4563d8524c75c42a19924ba5916318db0e6eb97a2c9a54d9cf462fe232e68b2",
  name: "getUserFn",
  filename: "src/server/auth.ts"
}, (opts) => getUserFn.__executeServer(opts));
const getUserFn = createServerFn({
  method: "GET"
}).handler(getUserFn_createServerFn_handler, async () => {
  return getUser();
});
export {
  getUserFn_createServerFn_handler
};
