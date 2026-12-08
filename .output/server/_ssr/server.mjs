import { s as splitSetCookieString, p as parseSetCookie } from "../_libs/cookie-es.mjs";
import { z as parseRedirect, A as isRedirect, C as mergeHeaders, D as getNormalizedURL, E as isPromise, w as waitForReason, F as normalizeSsrResponse, G as attachRouterServerSsrUtils, H as _getRenderedMatches, I as stripSsrResponseBody, J as bindSsrResponseToRequest, K as defineHandlerCallback, L as createSerializationAdapter, i as invariant, e as isNotFound, a as isDangerousProtocol, M as disposeSsrResponse, N as isSsrResponse, p as getScriptPreloadAttrs, O as getStylesheetHref, P as makeSerovalPlugin, Q as defaultSerovalDeserializerPlugins, s as resolveManifestCssLink, S as createRawStreamRPCPlugin, T as resolveManifestAssetLink, j as rootRouteId } from "../_libs/tanstack__router-core.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
import { f as fromJSON, t as toCrossJSONAsync, d as toCrossJSONStream } from "../_libs/seroval.mjs";
import { c as createServerHistory } from "../_libs/tanstack__history.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { r as renderRouterToStream, R as RouterProvider } from "../_libs/tanstack__react-router.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
function StartServer(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RouterProvider, { router: props.router });
}
var defaultStreamHandler = defineHandlerCallback(({ request, router, responseHeaders }) => renderRouterToStream({
  request,
  router,
  responseHeaders,
  children: /* @__PURE__ */ jsxRuntimeExports.jsx(StartServer, { router })
}));
function getSetCookieValues(headers) {
  const headersWithSetCookie = headers;
  if (typeof headersWithSetCookie.getSetCookie === "function") return headersWithSetCookie.getSetCookie();
  const value = headers.get("set-cookie");
  return value ? splitSetCookieString(value) : [];
}
var GLOBAL_EVENT_STORAGE_KEY = /* @__PURE__ */ Symbol.for("tanstack-start:event-storage");
var globalObj$1 = globalThis;
if (!globalObj$1[GLOBAL_EVENT_STORAGE_KEY]) globalObj$1[GLOBAL_EVENT_STORAGE_KEY] = new AsyncLocalStorage();
var eventStorage = globalObj$1[GLOBAL_EVENT_STORAGE_KEY];
var PROTECTED_RESPONSE_HEADERS = /* @__PURE__ */ Symbol.for("tanstack-start:protected-response-headers");
function getProtectedResponseHeaders(response) {
  return response[PROTECTED_RESPONSE_HEADERS];
}
function installProtectedResponseHeaders(response, headers) {
  Object.defineProperty(response, PROTECTED_RESPONSE_HEADERS, {
    value: headers,
    configurable: true
  });
}
function transferResponseProtocol(source, target) {
  const protectedHeaders = getProtectedResponseHeaders(source);
  if (protectedHeaders && getProtectedResponseHeaders(target) !== protectedHeaders) installProtectedResponseHeaders(target, protectedHeaders);
}
function transferResponseMetadata(source, target) {
  transferResponseProtocol(source, target);
  const event = eventStorage.getStore();
  const appliedHeaderAppends = event?.responseHeaderAppends?.get(source);
  if (appliedHeaderAppends) event.responseHeaderAppends.set(target, appliedHeaderAppends);
}
function sanitizeStatusMessage(statusMessage) {
  return statusMessage.replace(/[^\t\x20-\x7e]/g, "");
}
function sanitizeStatusCode(statusCode) {
  const code = typeof statusCode === "string" ? Number(statusCode) : statusCode;
  if (code === void 0 || !Number.isInteger(code) || code < 200 || code > 599) return;
  return code;
}
function getObjectProperty(value, key) {
  if (typeof value === "object" && value || typeof value === "function") return value[key];
}
function getStatusCodeProperty(value, key) {
  const property = getObjectProperty(value, key);
  if (typeof property === "string" || typeof property === "number") return property;
}
function getErrorStatus(error) {
  const cause = getObjectProperty(error, "cause");
  return sanitizeStatusCode(getStatusCodeProperty(error, "status") ?? getStatusCodeProperty(error, "statusCode") ?? getStatusCodeProperty(cause, "status") ?? getStatusCodeProperty(cause, "statusCode"));
}
function getErrorStatusText(error) {
  const cause = getObjectProperty(error, "cause");
  const statusText = getObjectProperty(error, "statusText") ?? getObjectProperty(error, "statusMessage") ?? getObjectProperty(cause, "statusText") ?? getObjectProperty(cause, "statusMessage");
  if (typeof statusText === "string") return sanitizeStatusMessage(statusText);
}
var GENERATED_BODY_EXCLUDED_HEADERS = /* @__PURE__ */ new Set([
  "connection",
  "content-encoding",
  "content-length",
  "keep-alive",
  "proxy-connection",
  "te",
  "trailer",
  "transfer-encoding"
]);
function isResponse(value) {
  return value instanceof Response || Object.prototype.toString.call(value) === "[object Response]";
}
function getErrorHeaders(error) {
  let init = getObjectProperty(error, "headers");
  if (!init) {
    const cause = getObjectProperty(error, "cause");
    if (isResponse(cause)) return;
    init = getObjectProperty(cause, "headers");
  }
  if (!init) return;
  let headers;
  try {
    headers = new Headers(init);
  } catch {
    return;
  }
  for (const name of GENERATED_BODY_EXCLUDED_HEADERS) headers.delete(name);
  return headers;
}
function getDistinctCookieKey(name, options, defaultPath = "") {
  return [
    name,
    options.domain || "",
    options.path ?? defaultPath
  ].join(";");
}
function getDistinctCookieKeyFromHeader(cookie) {
  const parsed = parseSetCookie(cookie);
  return parsed ? getDistinctCookieKey(parsed.name, parsed) : `\0${cookie}`;
}
function replaceSetCookieValues(headers, cookies) {
  headers.delete("set-cookie");
  for (const cookie of cookies) headers.append("set-cookie", cookie);
}
function getCookieKey(state, cookie) {
  const keys = state.setCookieKeys ||= /* @__PURE__ */ new Map();
  let key = keys.get(cookie);
  if (key === void 0) {
    key = getDistinctCookieKeyFromHeader(cookie);
    keys.set(cookie, key);
  }
  return key;
}
function getMergedSetCookieValues(state, currentCookies, cookiesToMerge) {
  if (currentCookies.length === 0) return cookiesToMerge;
  const cookieKeysToMerge = /* @__PURE__ */ new Set();
  for (const cookie of cookiesToMerge) cookieKeysToMerge.add(getCookieKey(state, cookie));
  return currentCookies.filter((cookie) => !cookieKeysToMerge.has(getCookieKey(state, cookie))).concat(cookiesToMerge);
}
function hasProtectedHeaderChanges(response, protectedHeaders) {
  const headers = response.headers;
  for (const [name, value] of protectedHeaders) if (headers.get(name) !== value) return true;
  return false;
}
function applyProtectedHeaders(protectedHeaders, headers) {
  for (const [name, value] of protectedHeaders) if (value === null) headers.delete(name);
  else headers.set(name, value);
}
function applyHeaderState(target, state, generatedBody, protectedHeaders, appliedHeaderAppends) {
  let headers = target;
  const mutableHeaders = () => {
    if (headers === target) headers = new Headers(target);
    return headers;
  };
  if (state.clearHeaders) {
    for (const name of Array.from(target.keys())) if (!protectedHeaders?.has(name)) mutableHeaders().delete(name);
  }
  if (!state.clearHeaders && state.removedHeaders) {
    for (const name of state.removedHeaders) if (!protectedHeaders?.has(name) && headers.has(name)) mutableHeaders().delete(name);
  }
  for (const [name, value] of state.headers) if (name !== "set-cookie" && !protectedHeaders?.has(name) && !(generatedBody && GENERATED_BODY_EXCLUDED_HEADERS.has(name))) {
    let append = state.headerAppends?.get(name);
    if (!append) {
      if (headers.get(name) !== value) mutableHeaders().set(name, value);
      continue;
    }
    const applied = appliedHeaderAppends?.get(name);
    const pending = [];
    while (append && append !== applied) {
      pending.push(append.value);
      append = append.previous;
    }
    for (let index = pending.length - 1; index >= 0; index--) mutableHeaders().append(name, pending[index]);
  }
  if (state.setCookieBehavior && !protectedHeaders?.has("set-cookie")) {
    const eventSetCookies = getSetCookieValues(state.headers);
    const currentCookies = getSetCookieValues(headers);
    const cookies = state.setCookieBehavior === "replace" ? eventSetCookies : getMergedSetCookieValues(state, currentCookies, eventSetCookies);
    if (cookies.length !== currentCookies.length || cookies.some((cookie, index) => cookie !== currentCookies[index])) replaceSetCookieValues(mutableHeaders(), cookies);
  }
  return headers;
}
function canHaveBody(method, status) {
  return method !== "HEAD" && status !== 204 && status !== 205 && status !== 304;
}
function isSerializedResponse(protectedHeaders) {
  return typeof protectedHeaders?.get("content-type") === "string";
}
function getHelperStatus(state, serialized) {
  const status = state?.status;
  if (!serialized || status === void 0 || canHaveBody("GET", status)) return status;
}
function getHelperStatusText(state, helperStatus) {
  return helperStatus === state?.status ? state?.statusText : void 0;
}
function cancelDroppedBody(response, reason) {
  try {
    response.body?.cancel(reason).catch(() => {
    });
  } catch {
  }
}
function createReconciledResponse(body, status, statusText, headers) {
  try {
    return new Response(body, {
      status,
      statusText,
      headers
    });
  } catch (cause) {
    throw new Error("Unable to reconcile response because its body has already been consumed or locked.", { cause });
  }
}
function finalizeResponse(response, event) {
  return applyResponseState(response, event, event.request.method);
}
function applyResponseState(response, event, method, disposeBody) {
  const protectedHeaders = getProtectedResponseHeaders(response);
  const serialized = isSerializedResponse(protectedHeaders);
  let helperStatus = getHelperStatus(event.responseState, serialized);
  const mustDropBody = !canHaveBody(method, helperStatus ?? response.status) && response.body !== null;
  if (mustDropBody) {
    const reason = method === "HEAD" ? "HEAD body stripped" : "Response body dropped by Start reconciliation";
    if (disposeBody) disposeBody(reason);
    else cancelDroppedBody(response, reason);
    helperStatus = getHelperStatus(event.responseState, serialized);
  }
  const state = event.responseState;
  if (!state && !mustDropBody) {
    event.currentResponse = response;
    return response;
  }
  const status = helperStatus ?? response.status;
  const statusText = getHelperStatusText(state, helperStatus) ?? response.statusText;
  const statusChanged = status !== response.status;
  const statusTextChanged = statusText !== response.statusText;
  const headers = state ? applyHeaderState(response.headers, state, serialized, protectedHeaders, event.responseHeaderAppends?.get(response)) : response.headers;
  const reconciled = statusChanged || statusTextChanged || mustDropBody || headers !== response.headers ? createReconciledResponse(mustDropBody ? null : response.body, status, statusText, headers) : response;
  if (protectedHeaders && reconciled !== response) installProtectedResponseHeaders(reconciled, protectedHeaders);
  return publishResponse(reconciled, event);
}
function publishResponse(response, event) {
  const headerAppends = event.responseState?.headerAppends;
  if (headerAppends?.size) (event.responseHeaderAppends ||= /* @__PURE__ */ new WeakMap()).set(response, new Map(headerAppends));
  event.currentResponse = response;
  return response;
}
function getHttpErrorStatus(status) {
  return status !== void 0 && status >= 400 ? status : void 0;
}
function resolveErrorStatus(error, event) {
  const metadataStatus = getErrorStatus(error);
  const errorStatus = getHttpErrorStatus(metadataStatus);
  if (errorStatus === void 0) console.error(error);
  const state = event?.responseState;
  const helperStatus = getHttpErrorStatus(state?.status);
  const status = helperStatus ?? errorStatus ?? 500;
  const statusText = getHelperStatusText(state, helperStatus) ?? (status === errorStatus || metadataStatus === void 0 ? getErrorStatusText(error) : void 0) ?? "";
  if (state && state.status !== helperStatus) {
    state.status = void 0;
    state.statusText = void 0;
  }
  return {
    status,
    statusText
  };
}
function resolveErrorResponseStatus(error) {
  return resolveErrorStatus(error, eventStorage.getStore());
}
function createErrorResponse(error, event) {
  let headers = getErrorHeaders(error) ?? new Headers();
  const { status, statusText } = resolveErrorStatus(error, event);
  const state = event.responseState;
  const body = canHaveBody(event.request.method, status) ? JSON.stringify({
    status,
    statusText,
    unhandled: true,
    message: "HTTPError"
  }) : null;
  if (!headers.has("content-type")) headers.set("content-type", "application/json");
  if (state) headers = applyHeaderState(headers, state, true);
  return publishResponse(new Response(body !== null && !headers.has("content-type") ? new TextEncoder().encode(body) : body, {
    status,
    statusText,
    headers
  }), event);
}
function finalizeError(error, event) {
  if (error instanceof Response) return finalizeResponse(error, event);
  return createErrorResponse(error, event);
}
function handleStartError(error) {
  const event = eventStorage.getStore();
  if (event) return finalizeError(error, event);
  if (error instanceof Response) return error;
  const request = new Request("http://localhost");
  return createErrorResponse(error, {
    request,
    requestUrl: new URL(request.url)
  });
}
function reconcileResponse(response, event, disposeBody) {
  if (!event.responseState && (response === event.currentResponse || canHaveBody("GET", response.status)) || isRedirect(response)) {
    event.currentResponse = response;
    return response;
  }
  return applyResponseState(response, event, "GET", disposeBody);
}
function restoreResponseProtocol(response, event) {
  const protectedHeaders = getProtectedResponseHeaders(response);
  if (!protectedHeaders || !hasProtectedHeaderChanges(response, protectedHeaders)) return response;
  const headers = new Headers(response.headers);
  applyProtectedHeaders(protectedHeaders, headers);
  const restored = createReconciledResponse(response.body, response.status, response.statusText, headers);
  transferResponseMetadata(response, restored);
  event.currentResponse = restored;
  return restored;
}
function createFinalizedResponse(body, headers, protectedHeaders, event) {
  const state = event.responseState;
  let status = 200;
  let statusText = "";
  if (state) {
    const helperStatus = getHelperStatus(state, true);
    status = helperStatus ?? 200;
    statusText = getHelperStatusText(state, helperStatus) ?? "";
    headers = applyHeaderState(headers, state, true, protectedHeaders);
  }
  const response = new Response(canHaveBody(event.request.method, status) ? body : null, {
    status,
    statusText,
    headers
  });
  installProtectedResponseHeaders(response, protectedHeaders);
  return publishResponse(response, event);
}
function protectResponseHeaders(response, headers) {
  const previous = getProtectedResponseHeaders(response);
  if (previous === headers) return;
  if (previous) {
    const merged = new Map(previous);
    for (const [name, value] of headers) merged.set(name, value);
    headers = merged;
  }
  installProtectedResponseHeaders(response, headers);
}
function setProtectedResponseHeaders(response, headers) {
  let next;
  try {
    next = new Response(response.body, response);
    applyProtectedHeaders(headers, next.headers);
  } catch (cause) {
    throw new Error("Unable to set response header because its body has already been consumed or locked.", { cause });
  }
  transferResponseMetadata(response, next);
  protectResponseHeaders(next, headers);
  return next;
}
function decodePathname(pathname) {
  try {
    return decodeURI(pathname);
  } catch (error) {
    if (error instanceof URIError) return;
    throw error;
  }
}
function runInStartRequest(request, requestOpts, handler) {
  let requestUrl;
  try {
    requestUrl = new URL(request.url);
  } catch (error) {
    if (error instanceof TypeError) return new Response(null, {
      status: 400,
      statusText: "Bad Request"
    });
    throw error;
  }
  const pathname = requestUrl.pathname;
  if (pathname.includes("%") && decodePathname(pathname) === void 0) return new Response(null, {
    status: 400,
    statusText: "Bad Request"
  });
  const event = {
    request,
    requestUrl
  };
  return eventStorage.run(event, handler, request, requestOpts, event);
}
function createServerEntry$1(entry) {
  return { fetch: withStartRequest(async (request, requestOpts) => {
    try {
      return await entry.fetch(request, requestOpts);
    } catch (error) {
      return handleStartError(error);
    }
  }) };
}
function withStartRequest(handler) {
  return (request, requestOpts) => {
    const event = eventStorage.getStore();
    if (event?.request === request) return handler(request, requestOpts, event);
    return runInStartRequest(request, requestOpts, handler);
  };
}
function getStartEvent() {
  const event = eventStorage.getStore();
  if (!event) throw new Error(`No StartEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
  return event;
}
function getParsedRequestUrl(request) {
  const event = eventStorage.getStore();
  if (event && event.request === request) return event.requestUrl;
  return new URL(request.url);
}
function getRequestHeaders() {
  return getStartEvent().request.headers;
}
function getSerializedResponseState() {
  const state = getStartEvent().responseState;
  const status = getHelperStatus(state, true);
  return {
    status,
    statusText: getHelperStatusText(state, status)
  };
}
async function getStartManifest(matchedRoutes) {
  const { tsrStartManifest } = await import("../_tanstack-start-manifest_v-NaqQDLa_.mjs");
  const startManifest = tsrStartManifest();
  let routes = startManifest.routes;
  routes[rootRouteId];
  const manifestRoutes = {};
  for (const k in routes) {
    const v = routes[k];
    const result = {};
    if (v.preloads && v.preloads.length > 0) result.preloads = v.preloads;
    if (v.scripts && v.scripts.length > 0) result.scripts = v.scripts;
    if (v.css?.length) result.css = v.css;
    if (result.preloads || result.scripts || result.css) manifestRoutes[k] = result;
  }
  return {
    ...startManifest.scriptFormat ? { scriptFormat: startManifest.scriptFormat } : {},
    ...startManifest.inlineCss ? { inlineCss: startManifest.inlineCss } : {},
    routes: manifestRoutes
  };
}
const manifest = {
  "06e2f93b7a16d3c8599bb9ae444041e8f0d08be1ad7e36ac9f4daea7f63c2e67": {
    functionName: "deleteExerciseFn_createServerFn_handler",
    importer: () => import("./exercise-Dk4fFfBo.mjs")
  },
  "0ae396617c8cdc738d0938b197c38c288bbbf132992abd9c49632bbbc751abb5": {
    functionName: "getAllTodosByUserFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "0f595d4d9553e97b5e8118a63d36984ebb571b3745cfe02e7f689106033376ec": {
    functionName: "getExercisePageDataFn_createServerFn_handler",
    importer: () => import("./exercise-Dk4fFfBo.mjs")
  },
  "1b40c7c116153c0a653ac103ea7e3f0bf87180a5bdcc4ad02ea6b0dc825dac88": {
    functionName: "addHabitFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "2bbd38d8835dbdcc367b2030fede8e337b7b90827fbd6390f8979464fd5a4126": {
    functionName: "toggleTodoCompletionFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "3350165972b9c8c7ae8cb3f60be0e79a48582c4aad28ada794ce214df36de913": {
    functionName: "addTodoFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "365e4acbd8bf166beeed5f2f6a070a984a105d30b31eed084a7d82ee0b37ac4f": {
    functionName: "updateExerciseFn_createServerFn_handler",
    importer: () => import("./exercise-Dk4fFfBo.mjs")
  },
  "3769878e39a5c11a20675807dddc3db6021d0cf99e69f220ce6a52f8b5f5cd08": {
    functionName: "toggleHabitExecutionFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "4b16289ef1a3589c584af5cc5ea7b7588e8b252d353cdcb2ae98c792af98e144": {
    functionName: "getHabitsPageDataFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "4ea47ebd1fd92afe126c1704f14ae1ac224d7d0e3fca8f6628debcb4e92ae60e": {
    functionName: "toggleHabitArchiveFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "710e43a766c6c0627d08b0fe336aa3d343e0fe0e75480e4346bd5932ecf7449c": {
    functionName: "toggleTodoArchiveFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "7603d9e0789a71b7c819dc221743b4805587412dc0feb288f1423a81edb412b3": {
    functionName: "deleteHabitFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "78a82566b89157d85a4182ff5bb7760dd56d43b478f6e6d2b002963e4374e190": {
    functionName: "addExerciseFn_createServerFn_handler",
    importer: () => import("./exercise-Dk4fFfBo.mjs")
  },
  "8228224c886d201a870a593972bb4208ca4e0699313d0f47a48024a202e7cb6c": {
    functionName: "addExerciseLogFn_createServerFn_handler",
    importer: () => import("./exercise-Dk4fFfBo.mjs")
  },
  "89b4079b18f8ea48aa29a9994520ce16abeb455c175315a1e7008bea9c3ee24b": {
    functionName: "editHabitFn_createServerFn_handler",
    importer: () => import("./habits-BsPmnPFP.mjs")
  },
  "a1ceab6aae809cdc7d07821f3e5172b9acb23e84baad0b1372cdf9731ceaa8bf": {
    functionName: "deleteTodoFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "a4563d8524c75c42a19924ba5916318db0e6eb97a2c9a54d9cf462fe232e68b2": {
    functionName: "getUserFn_createServerFn_handler",
    importer: () => import("./auth-CoUhscWA.mjs")
  },
  "aa0388410df89d2a7ab2229d802c5223396cf2f6a37a62415c96b60db7772697": {
    functionName: "editTodoFn_createServerFn_handler",
    importer: () => import("./todos-BGXnjDT_.mjs")
  },
  "faad2eb9e15ce3e5565ae77f736cc0b1c1db7c9acdea9ebd2818861f421f44ab": {
    functionName: "getDashboardDataFn_createServerFn_handler",
    importer: () => import("./dashboard-C6L65siE.mjs")
  }
};
async function getServerFnById(id, access) {
  const serverFnInfo = manifest[id];
  if (!serverFnInfo) {
    throw new Error("Server function info not found for " + id);
  }
  const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
  if (!fnModule) {
    throw new Error("Server function module not resolved for " + id);
  }
  const action = fnModule[serverFnInfo.functionName];
  if (!action) {
    throw new Error("Server function module export not resolved for serverFn ID: " + id);
  }
  return action;
}
var TSS_FORMDATA_CONTEXT = "__TSS_CONTEXT";
var TSS_SERVER_FUNCTION = /* @__PURE__ */ Symbol.for("TSS_SERVER_FUNCTION");
var TSS_SERVER_FUNCTION_FACTORY = /* @__PURE__ */ Symbol.for("TSS_SERVER_FUNCTION_FACTORY");
var X_TSS_SERIALIZED = "x-tss-serialized";
var X_TSS_RAW_RESPONSE = "x-tss-raw";
var TSS_CONTENT_TYPE_FRAMED = "application/x-tss-framed";
var FRAME_TYPE_JSON = 0;
var FRAME_TYPE_CHUNK = 1;
var FRAME_TYPE_END = 2;
var FRAME_TYPE_ERROR = 3;
var FRAME_HEADER_SIZE = 9;
var MAX_FRAME_PAYLOAD_SIZE = 16777216;
var MAX_FRAMED_STREAMS = 1024;
var TSS_CONTENT_TYPE_FRAMED_VERSIONED = `${TSS_CONTENT_TYPE_FRAMED}; v=1`;
var GLOBAL_STORAGE_KEY = /* @__PURE__ */ Symbol.for("tanstack-start:start-storage-context");
var globalObj = globalThis;
if (!globalObj[GLOBAL_STORAGE_KEY]) globalObj[GLOBAL_STORAGE_KEY] = new AsyncLocalStorage();
var startStorage = globalObj[GLOBAL_STORAGE_KEY];
function runWithStartContext(context, fn) {
  return startStorage.run(context, fn);
}
function getStartContext(opts) {
  const context = startStorage.getStore();
  if (!context && opts?.throwIfNotFound !== false) throw new Error(`No Start context found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
  return context;
}
var getStartOptions = () => getStartContext().startOptions;
function getSerovalPlugins(routerPlugins) {
  return [...getStartOptions()?.serializationAdapters?.map(makeSerovalPlugin) ?? [], ...routerPlugins];
}
var textEncoder$1 = new TextEncoder();
var EMPTY_PAYLOAD = /* @__PURE__ */ new Uint8Array(0);
var MAX_ERROR_MESSAGE_CODE_UNITS = 4096;
function encodeFrame(type, streamId, payload) {
  if (payload.byteLength > MAX_FRAME_PAYLOAD_SIZE) throw new RangeError(`Frame payload exceeds ${MAX_FRAME_PAYLOAD_SIZE} bytes`);
  const frame = new Uint8Array(FRAME_HEADER_SIZE + payload.length);
  frame[0] = type;
  frame[1] = streamId >>> 24 & 255;
  frame[2] = streamId >>> 16 & 255;
  frame[3] = streamId >>> 8 & 255;
  frame[4] = streamId & 255;
  frame[5] = payload.length >>> 24 & 255;
  frame[6] = payload.length >>> 16 & 255;
  frame[7] = payload.length >>> 8 & 255;
  frame[8] = payload.length & 255;
  frame.set(payload, FRAME_HEADER_SIZE);
  return frame;
}
function encodeErrorPayload(error) {
  const originalMessage = error instanceof Error ? error.message : String(error ?? "Unknown error");
  const message = originalMessage.length > MAX_ERROR_MESSAGE_CODE_UNITS ? `${originalMessage.slice(0, MAX_ERROR_MESSAGE_CODE_UNITS)}…` : originalMessage;
  return textEncoder$1.encode(message);
}
function createMultiplexedStream(recordStream, options = {}) {
  let controller;
  let stopped = false;
  let activePumps = 0;
  let wakeDemand;
  let admission;
  const readers = /* @__PURE__ */ new Set();
  const pendingRawStreams = /* @__PURE__ */ new Set();
  const abortOutput = () => errorOutput(options.signal?.reason);
  const wakeAdmission = () => {
    const wake = wakeDemand;
    wakeDemand = void 0;
    wake?.();
  };
  const cancelReader = (reader, reason) => {
    reader.cancel(reason).catch(() => {
    });
  };
  const cancelStream = (stream, reason) => {
    stream.cancel(reason).catch(() => {
    });
  };
  const stop = (reason) => {
    if (stopped) return false;
    stopped = [reason];
    options.signal?.removeEventListener("abort", abortOutput);
    wakeAdmission();
    for (const reader of readers) cancelReader(reader, reason);
    for (const stream of pendingRawStreams) cancelStream(stream, reason);
    pendingRawStreams.clear();
    return true;
  };
  const errorOutput = (error) => {
    if (!stop(error)) return;
    try {
      controller.error(error);
    } catch {
    }
  };
  const waitForDemand = async () => {
    while (!stopped && (controller.desiredSize ?? 0) <= 0) await new Promise((resolve) => {
      wakeDemand = resolve;
    });
    return !stopped;
  };
  const admitFrame = (type, streamId, payload) => {
    if (stopped) return false;
    if (!admission && (controller.desiredSize ?? 0) > 0) {
      controller.enqueue(encodeFrame(type, streamId, payload));
      return true;
    }
    const runAdmission = async () => {
      if (!await waitForDemand()) return false;
      controller.enqueue(encodeFrame(type, streamId, payload));
      return true;
    };
    const result = admission ? admission.then(runAdmission) : runAdmission();
    const clearAdmission = () => {
      if (admission === tail) admission = void 0;
    };
    const tail = result.then(clearAdmission, clearAdmission);
    admission = tail;
    return result;
  };
  const maybeClose = () => {
    if (activePumps !== 0 || !stop()) return;
    try {
      controller.close();
    } catch {
    }
  };
  const startPump = (pump) => {
    activePumps++;
    pump().then(() => {
      activePumps--;
      maybeClose();
    }, (error) => {
      activePumps--;
      errorOutput(error);
    });
  };
  async function pumpRawStream(streamId, stream) {
    const reader = stream.getReader();
    readers.add(reader);
    try {
      while (!stopped) {
        const { done, value } = await reader.read();
        if (stopped) return;
        if (done) {
          const frameAdmission = admitFrame(FRAME_TYPE_END, streamId, EMPTY_PAYLOAD);
          if (frameAdmission !== true) await frameAdmission;
          return;
        }
        if (!(value instanceof Uint8Array)) throw new TypeError("RawStream chunks must be Uint8Array");
        let offset = 0;
        do {
          const chunk = value.byteLength <= MAX_FRAME_PAYLOAD_SIZE ? value : value.subarray(offset, offset + MAX_FRAME_PAYLOAD_SIZE);
          const frameAdmission = admitFrame(FRAME_TYPE_CHUNK, streamId, chunk);
          if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
          offset += MAX_FRAME_PAYLOAD_SIZE;
        } while (offset < value.byteLength);
      }
    } catch (error) {
      if (!stopped) {
        const frameAdmission = admitFrame(FRAME_TYPE_ERROR, streamId, encodeErrorPayload(error));
        if (frameAdmission !== true) await frameAdmission;
      }
    } finally {
      readers.delete(reader);
      reader.releaseLock();
    }
  }
  async function pumpRecords() {
    const reader = recordStream.getReader();
    readers.add(reader);
    try {
      while (!stopped) {
        const { done, value } = await reader.read();
        if (stopped) {
          if (!done) for (const registration of value.rawStreams) cancelStream(registration.stream, stopped[0]);
          return;
        }
        if (done) return;
        for (const registration of value.rawStreams) pendingRawStreams.add(registration.stream);
        const frameAdmission = admitFrame(FRAME_TYPE_JSON, 0, value.json);
        if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
        for (const registration of value.rawStreams) {
          pendingRawStreams.delete(registration.stream);
          startPump(pumpRawStream.bind(void 0, registration.id, registration.stream));
        }
      }
    } catch (error) {
      if (!stopped) errorOutput(error);
    } finally {
      readers.delete(reader);
      reader.releaseLock();
    }
  }
  return new ReadableStream({
    start(ctrl) {
      controller = ctrl;
      if (options.signal?.aborted) {
        cancelStream(recordStream, options.signal.reason);
        errorOutput(options.signal.reason);
        return;
      }
      options.signal?.addEventListener("abort", abortOutput, { once: true });
      startPump(pumpRecords);
    },
    pull() {
      wakeAdmission();
    },
    cancel(reason) {
      if (stop(reason)) options.onCancel?.(reason);
    }
  });
}
var getStartContextServerOnly = getStartContext;
function isSafeKey(key) {
  return key !== "__proto__" && key !== "constructor" && key !== "prototype";
}
function safeObjectMerge(target, source) {
  const result = /* @__PURE__ */ Object.create(null);
  if (target) {
    const keys = Object.keys(target);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (isSafeKey(key)) result[key] = target[key];
    }
  }
  if (source && typeof source === "object") {
    const keys = Object.keys(source);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (isSafeKey(key)) result[key] = source[key];
    }
  }
  return result;
}
function createNullProtoObject(source) {
  return source ? safeObjectMerge(source, void 0) : /* @__PURE__ */ Object.create(null);
}
var createServerFn = (options, __opts) => {
  const resolvedOptions = __opts || options || {};
  if (typeof resolvedOptions.method === "undefined") resolvedOptions.method = "GET";
  const res = {
    options: resolvedOptions,
    middleware: (middleware) => {
      const newMiddleware = [...resolvedOptions.middleware || []];
      middleware.forEach((item) => {
        if (TSS_SERVER_FUNCTION_FACTORY in item) {
          if (item.options.middleware) newMiddleware.push(...item.options.middleware);
        } else newMiddleware.push(item);
      });
      const res2 = createServerFn(void 0, {
        ...resolvedOptions,
        middleware: newMiddleware
      });
      res2[TSS_SERVER_FUNCTION_FACTORY] = true;
      return res2;
    },
    validator: (validator) => {
      return createServerFn(void 0, {
        ...resolvedOptions,
        validator
      });
    },
    handler: (...args) => {
      const [extractedFn, serverFn] = args;
      const newOptions = {
        ...resolvedOptions,
        extractedFn,
        serverFn
      };
      const resolvedMiddleware = [...newOptions.middleware || [], serverFnBaseToMiddleware(newOptions)];
      extractedFn.method = resolvedOptions.method;
      return Object.assign(async (opts) => {
        const result = await executeMiddleware$1(resolvedMiddleware, "client", {
          ...extractedFn,
          ...newOptions,
          data: opts?.data,
          headers: opts?.headers,
          signal: opts?.signal,
          fetch: opts?.fetch,
          context: createNullProtoObject()
        });
        if ("error" in result) throw parseRedirect(result.error) ?? result.error;
        return result.result;
      }, {
        ...extractedFn,
        method: resolvedOptions.method,
        __executeServer: async (opts) => {
          const startContext = getStartContextServerOnly();
          const serverContextAfterGlobalMiddlewares = startContext.contextAfterGlobalMiddlewares;
          const ctx = {
            ...extractedFn,
            data: opts.data,
            method: opts.method ?? resolvedOptions.method,
            serverFnMeta: extractedFn.serverFnMeta,
            context: safeObjectMerge(opts.context, serverContextAfterGlobalMiddlewares),
            request: startContext.request
          };
          const result = await executeMiddleware$1(resolvedMiddleware, "server", ctx);
          if ("error" in result) return { error: result.error };
          return result.sendContext === void 0 ? { result: result.result } : {
            result: result.result,
            context: result.sendContext
          };
        }
      });
    }
  };
  const fun = (options2) => {
    return createServerFn(void 0, {
      ...resolvedOptions,
      ...options2
    });
  };
  return Object.assign(fun, res);
};
function mergeOptionalSendContext(target, source) {
  return target === void 0 && source === void 0 ? void 0 : safeObjectMerge(target, source);
}
function mergeOptionalHeaders(target, source) {
  return target || source ? mergeHeaders(target, source) : void 0;
}
async function executeMiddleware$1(middlewares, env, opts) {
  const flattenedMiddlewares = flattenMiddlewares((getStartOptions()?.functionMiddleware || []).concat(middlewares), void 0, env === "server" ? new Set(getStartContextServerOnly({ throwIfNotFound: false })?.executedRequestMiddlewares) : void 0);
  let index = 0;
  const callNextMiddleware = async (callerCtx, userCtx) => {
    let ctx = callerCtx;
    if (userCtx !== void 0) {
      ctx = {
        ...callerCtx,
        ...userCtx
      };
      ctx.context = safeObjectMerge(callerCtx.context, userCtx.context);
      ctx.sendContext = mergeOptionalSendContext(callerCtx.sendContext, userCtx.sendContext);
      ctx.headers = mergeOptionalHeaders(callerCtx.headers, userCtx.headers);
      ctx._callSiteFetch = callerCtx._callSiteFetch;
      ctx.fetch = callerCtx._callSiteFetch ?? userCtx.fetch ?? callerCtx.fetch;
      ctx.result = userCtx.result !== void 0 ? userCtx.result : userCtx instanceof Response ? userCtx : callerCtx.result;
    }
    let result = ctx;
    while (index < flattenedMiddlewares.length) {
      const options = flattenedMiddlewares[index++].options;
      const validator = options.validator;
      if (validator && env === "server") ctx.data = await execValidator(validator, ctx.data);
      const middlewareFn = env === "client" ? options.client : options.server;
      if (middlewareFn) {
        result = await middlewareFn({
          ...ctx,
          next: (nextCtx = {}) => callNextMiddleware(ctx, nextCtx)
        });
        if (result instanceof Response) {
          if (isRedirect(result)) throw result;
          result = {
            ...ctx,
            result
          };
        } else if (!result) throw new Error("User middleware returned undefined. You must call next() or return a result in your middlewares.");
        break;
      }
    }
    if ("error" in result) throw result.error;
    return result;
  };
  const initialCtx = {
    ...opts,
    headers: opts.headers || (env === "client" ? {} : void 0),
    sendContext: opts.sendContext,
    context: opts.context || createNullProtoObject(),
    _callSiteFetch: opts.fetch
  };
  if (initialCtx.sendContext !== void 0) initialCtx.sendContext ||= {};
  try {
    return await callNextMiddleware(initialCtx);
  } catch (error) {
    return {
      ...initialCtx,
      error
    };
  }
}
function flattenMiddlewares(middlewares, maxDepth = 100, seen = /* @__PURE__ */ new Set()) {
  const flattened = [];
  const recurse = (middleware, depth) => {
    if (depth > maxDepth) throw new Error(`Middleware nesting depth exceeded maximum of ${maxDepth}. Check for circular references.`);
    middleware.forEach((m) => {
      if (m.options.middleware) recurse(m.options.middleware, depth + 1);
      if (!seen.has(m)) {
        seen.add(m);
        flattened.push(m);
      }
    });
  };
  recurse(middlewares, 0);
  return flattened;
}
async function execValidator(validator, input) {
  if (validator == null) return {};
  if ("~standard" in validator) {
    const result = await validator["~standard"].validate(input);
    if (result.issues) throw new Error(JSON.stringify(result.issues, void 0, 2));
    return result.value;
  }
  if ("parse" in validator) return validator.parse(input);
  if (typeof validator === "function") return validator(input);
  throw new Error("Invalid validator type!");
}
function serverFnBaseToMiddleware(options) {
  return {
    "~types": void 0,
    options: {
      validator: options.validator,
      client: async ({ next, sendContext, fetch: fetch2, ...ctx }) => {
        const payload = {
          ...ctx,
          context: sendContext,
          fetch: fetch2
        };
        return next(await options.extractedFn?.(payload));
      },
      server: async ({ next: _next, ...ctx }) => {
        const result = await options.serverFn?.(ctx);
        return {
          ...ctx,
          result
        };
      }
    }
  };
}
var createMiddleware = (options, __opts) => {
  const resolvedOptions = {
    type: "request",
    ...__opts || options
  };
  return {
    options: resolvedOptions,
    middleware: (middleware) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { middleware }));
    },
    validator: (validator) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { validator }));
    },
    client: (client) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { client }));
    },
    server: (server2) => {
      return createMiddleware({}, Object.assign(resolvedOptions, { server: server2 }));
    }
  };
};
var innerCreateCsrfMiddleware = (opts = {}) => {
  const continueRequest = (result, ctx) => {
    return isValidationResultAllowed(result, opts) ? ctx.next() : getFailureResponse(opts, ctx);
  };
  const validateRequest = (ctx) => {
    const result = validateCsrfRequest(opts, ctx);
    if (isPromise(result)) return result.then((result2) => continueRequest(result2, ctx));
    return continueRequest(result, ctx);
  };
  const middleware = createMiddleware().server((ctx) => {
    const csrfCtx = ctx;
    try {
      if (opts.filter) {
        const shouldValidate = opts.filter(csrfCtx);
        if (isPromise(shouldValidate)) return shouldValidate.then((shouldValidate2) => shouldValidate2 ? validateRequest(csrfCtx) : ctx.next());
        if (!shouldValidate) return ctx.next();
      }
      return validateRequest(csrfCtx);
    } catch (error) {
      return Promise.reject(error);
    }
  });
  return middleware;
};
var createCsrfMiddleware = innerCreateCsrfMiddleware;
function isValidationResultAllowed(result, opts) {
  return result === true || result === void 0 && opts.allowRequestsWithoutOriginCheck === true;
}
function validateCsrfRequest(opts, ctx) {
  const fetchSite = ctx.request.headers.get("Sec-Fetch-Site");
  if (fetchSite !== null) return matchValue(opts.secFetchSite ?? "same-origin", fetchSite, ctx);
  const origin = ctx.request.headers.get("Origin");
  if (origin !== null) {
    if (opts.origin) return matchValue(opts.origin, origin, ctx);
    return origin === new URL(ctx.request.url).origin;
  }
  const referer = ctx.request.headers.get("Referer");
  if (referer === null || opts.referer === false) return;
  if (typeof opts.referer === "function") return opts.referer(referer, ctx);
  if (opts.origin) {
    const refererOrigin = getOriginFromUrl(referer);
    return refererOrigin !== void 0 && matchValue(opts.origin, refererOrigin, ctx);
  }
  return isRefererSameOrigin(referer, new URL(ctx.request.url).origin);
}
function matchValue(matcher, value, ctx) {
  if (typeof matcher === "function") return matcher(value, ctx);
  if (Array.isArray(matcher)) return matcher.includes(value);
  return value === matcher;
}
function getOriginFromUrl(url) {
  try {
    return new URL(url).origin;
  } catch {
    return;
  }
}
function isRefererSameOrigin(referer, requestOrigin) {
  if (referer === requestOrigin) return true;
  if (!referer.startsWith(requestOrigin)) return false;
  if (referer.length === requestOrigin.length) return true;
  const code = referer.charCodeAt(requestOrigin.length);
  return code === 47 || code === 63 || code === 35;
}
function getFailureResponse(opts, ctx) {
  if (typeof opts.failureResponse === "function") return opts.failureResponse(ctx);
  return opts.failureResponse?.clone() ?? new Response("Forbidden", {
    status: 403
  });
}
var SERIALIZED_JSON_HEADERS = /* @__PURE__ */ new Map([
  ["content-type", "application/json"],
  [X_TSS_SERIALIZED, "true"],
  [X_TSS_RAW_RESPONSE, null],
  ["location", null]
]);
var SERIALIZED_JSON_HEADER_INIT = new Headers({
  "content-type": "application/json",
  [X_TSS_SERIALIZED]: "true"
});
var DeferredResponse = class {
  constructor(body) {
    this.body = body;
  }
  createResponse(event) {
    return createFinalizedResponse(this.body, SERIALIZED_JSON_HEADER_INIT, SERIALIZED_JSON_HEADERS, event);
  }
};
var SERIALIZED_FRAMED_HEADERS = /* @__PURE__ */ new Map([
  ["content-type", TSS_CONTENT_TYPE_FRAMED_VERSIONED],
  [X_TSS_SERIALIZED, "true"],
  [X_TSS_RAW_RESPONSE, null],
  ["location", null]
]);
var NOT_FOUND_HEADERS = /* @__PURE__ */ new Map([
  ["content-type", "application/json"],
  [X_TSS_SERIALIZED, null],
  [X_TSS_RAW_RESPONSE, null],
  ["location", null]
]);
var RAW_RESPONSE_HEADERS = /* @__PURE__ */ new Map([[X_TSS_RAW_RESPONSE, "true"]]);
var THROWN_RESPONSE_HEADERS = /* @__PURE__ */ new Map([[X_TSS_RAW_RESPONSE, "thrown"]]);
var MAX_PAYLOAD_SIZE = 1e6;
var MAX_PENDING_SERIALIZATION_RECORDS = 1024;
var MAX_PENDING_SERIALIZATION_BYTES = 33554432;
var textEncoder = new TextEncoder();
function encodeSerializationRecord(value) {
  return textEncoder.encode(JSON.stringify(value));
}
function exceedsPendingSerializationLimit(record, recordCount, pendingBytes) {
  return recordCount >= MAX_PENDING_SERIALIZATION_RECORDS || pendingBytes + record.byteLength > MAX_PENDING_SERIALIZATION_BYTES;
}
function runSerializationCleanup(dispose) {
  try {
    dispose();
  } catch {
  }
}
function cancelRawStream(stream, reason) {
  stream.cancel(reason).catch(() => {
  });
}
function toThrownServerFnResponse(response) {
  return isRedirect(response) ? response : setProtectedResponseHeaders(response, THROWN_RESPONSE_HEADERS);
}
async function createServerFnErrorResponse(error, serovalPlugins) {
  if (isNotFound(error)) return isNotFoundResponse(error);
  const headers = getErrorHeaders(error) ?? new Headers();
  const { status, statusText } = resolveErrorResponseStatus(error);
  headers.set("Content-Type", "application/json");
  headers.set(X_TSS_SERIALIZED, "true");
  headers.delete(X_TSS_RAW_RESPONSE);
  headers.delete("location");
  const plugins = serovalPlugins ?? getSerovalPlugins(defaultSerovalDeserializerPlugins);
  let serializedError;
  try {
    serializedError = JSON.stringify(await toCrossJSONAsync({ error }, {
      refs: /* @__PURE__ */ new Map(),
      plugins
    }));
  } catch (serializationError) {
    serializedError = JSON.stringify(await toCrossJSONAsync({ error: serializationError }, {
      refs: /* @__PURE__ */ new Map(),
      plugins
    }));
  }
  const errorResponse = new Response(serializedError, {
    status,
    statusText,
    headers
  });
  protectResponseHeaders(errorResponse, SERIALIZED_JSON_HEADERS);
  return errorResponse;
}
var handleServerAction = async ({ request, serverFnId }) => {
  const methodUpper = request.method.toUpperCase();
  const action = await getServerFnById(serverFnId);
  if (action.method && methodUpper !== action.method) return new Response(`expected ${action.method} method. Got ${methodUpper}`, {
    status: 405,
    headers: { Allow: action.method }
  });
  const headers = request.headers;
  const isServerFn = headers.get("x-tsr-serverfn") === "true";
  let serovalPlugins;
  const getRequestSerovalPlugins = () => {
    return serovalPlugins ??= getSerovalPlugins(defaultSerovalDeserializerPlugins);
  };
  const contentType = headers.get("content-type");
  try {
    let res;
    if (contentType && (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded"))) {
      if (methodUpper === "GET") {
        if (false) ;
        invariant();
      }
      const formData = await request.formData();
      const serializedContext = formData.get(TSS_FORMDATA_CONTEXT);
      formData.delete(TSS_FORMDATA_CONTEXT);
      const params = {
        data: formData,
        method: methodUpper
      };
      if (typeof serializedContext === "string") try {
        const parsedContext = JSON.parse(serializedContext);
        const deserializedContext = fromJSON(parsedContext, { plugins: getRequestSerovalPlugins() });
        if (typeof deserializedContext === "object" && deserializedContext) params.context = deserializedContext;
      } catch (e) {
        if (false) ;
      }
      res = await action(params);
    } else {
      let json;
      if (methodUpper === "GET") {
        const payloadParam = getParsedRequestUrl(request).searchParams.get("payload");
        if (payloadParam && payloadParam.length > MAX_PAYLOAD_SIZE) throw new Error("Payload too large");
        json = payloadParam ? JSON.parse(payloadParam) : void 0;
      } else if (contentType?.includes("application/json")) json = await request.json();
      const payload = json === void 0 ? void 0 : fromJSON(json, { plugins: getRequestSerovalPlugins() });
      res = await action({
        data: payload?.data,
        context: payload?.context,
        method: methodUpper
      });
    }
    const failed = "error" in res;
    const unwrapped = failed ? res.error : res.result;
    if (!isServerFn && (unwrapped instanceof Response || unwrapped === null || typeof unwrapped !== "object")) return unwrapped;
    if (unwrapped instanceof Response) {
      if (failed) return toThrownServerFnResponse(unwrapped);
      if (isRedirect(unwrapped)) return unwrapped;
      return setProtectedResponseHeaders(unwrapped, RAW_RESPONSE_HEADERS);
    }
    return serializeResult(res, request, getRequestSerovalPlugins());
  } catch (error) {
    if (error instanceof Response) return error;
    return createServerFnErrorResponse(error, serovalPlugins);
  }
};
function serializeResult(res, request, plugins) {
  const initialRecords = [];
  let initialBytes = 0;
  const pendingRawStreams = [];
  let done = false;
  let initialParsed = false;
  let serializationFailure;
  let disposeSerialization;
  let onParse = (value, initial) => {
    if (serializationFailure) return;
    initialParsed ||= initial;
    const record = encodeSerializationRecord(value);
    if (exceedsPendingSerializationLimit(record, initialRecords.length, initialBytes)) {
      serializationFailure = [/* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit")];
      return;
    }
    initialRecords.push(record);
    initialBytes += record.byteLength;
  };
  let onDone = () => {
    if (initialParsed) done = true;
  };
  let onError = (error) => {
    serializationFailure ??= [error];
  };
  const rawStreamPlugin = createRawStreamRPCPlugin((id, stream) => {
    if (serializationFailure) {
      cancelRawStream(stream, serializationFailure[0]);
      return;
    }
    if (id > MAX_FRAMED_STREAMS) {
      const error = /* @__PURE__ */ new Error(`Too many raw streams in framed response (max ${MAX_FRAMED_STREAMS})`);
      cancelRawStream(stream, error);
      onError(error);
      return;
    }
    pendingRawStreams.push({
      id,
      stream
    });
  });
  const dispose = toCrossJSONStream(res, {
    refs: /* @__PURE__ */ new Map(),
    plugins: [rawStreamPlugin, ...plugins],
    onParse(value, initial) {
      onParse(value, initial);
    },
    onDone() {
      onDone();
    },
    onError: (error) => {
      onError(error);
    }
  });
  if (serializationFailure) {
    runSerializationCleanup(dispose);
    for (const registration of pendingRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
    throw serializationFailure[0];
  }
  if (!done) disposeSerialization = dispose;
  if (done && pendingRawStreams.length === 0 && initialRecords.length === 1) return new DeferredResponse(initialRecords[0]);
  if (done && initialRecords.length === 1) {
    const json = initialRecords[0];
    if (json.byteLength > MAX_FRAME_PAYLOAD_SIZE) {
      const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
      for (const registration of pendingRawStreams) cancelRawStream(registration.stream, error);
      throw error;
    }
    const rawStreams = pendingRawStreams.splice(0);
    initialRecords.length = 0;
    return createFramedResponse(new ReadableStream({
      start(controller) {
        controller.enqueue({
          json,
          rawStreams
        });
        controller.close();
      },
      cancel(reason) {
        for (const registration of rawStreams) cancelRawStream(registration.stream, reason);
      }
    }), { signal: request.signal });
  }
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const recordAbortController = new AbortController();
  let pendingBytes = 0;
  const pendingRecords = /* @__PURE__ */ new Set();
  const abortRecordStream = (error) => {
    if (serializationFailure) return;
    serializationFailure = [error];
    const disposeCurrentSerialization = disposeSerialization;
    disposeSerialization = void 0;
    for (const registration of pendingRawStreams.splice(0)) cancelRawStream(registration.stream, error);
    for (const record of pendingRecords) for (const registration of record.rawStreams) cancelRawStream(registration.stream, error);
    pendingRecords.clear();
    recordAbortController.abort(error);
    writer.abort(error).catch(() => {
    });
    if (disposeCurrentSerialization) runSerializationCleanup(disposeCurrentSerialization);
  };
  const writeRecord = (json, rawStreams) => {
    if (serializationFailure) {
      for (const registration of rawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
      return false;
    }
    if (json.byteLength > MAX_FRAME_PAYLOAD_SIZE || exceedsPendingSerializationLimit(json, pendingRecords.size, pendingBytes)) {
      const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
      for (const registration of rawStreams) cancelRawStream(registration.stream, error);
      onError(error);
      return false;
    }
    pendingBytes += json.byteLength;
    const record = {
      json,
      rawStreams
    };
    pendingRecords.add(record);
    writer.write(record).then(() => {
      pendingRecords.delete(record);
      pendingBytes -= json.byteLength;
    }, (error) => {
      const stillOwned = pendingRecords.delete(record);
      pendingBytes -= json.byteLength;
      if (stillOwned) for (const registration of rawStreams) cancelRawStream(registration.stream, error);
    });
    return true;
  };
  onParse = (value) => {
    if (serializationFailure) return;
    writeRecord(encodeSerializationRecord(value), pendingRawStreams.splice(0));
  };
  onDone = () => {
    if (serializationFailure) return;
    disposeSerialization = void 0;
    writer.close().catch(() => {
    });
  };
  onError = (error) => {
    abortRecordStream(error);
  };
  const initialRawStreams = pendingRawStreams.splice(0);
  for (let index = 0; index < initialRecords.length; index++) {
    const isLast = index === initialRecords.length - 1;
    if (!writeRecord(initialRecords[index], isLast ? initialRawStreams : [])) {
      if (!isLast) for (const registration of initialRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
      initialRecords.length = 0;
      throw serializationFailure[0];
    }
  }
  initialRecords.length = 0;
  if (done) onDone();
  writer.closed.catch((error) => {
    abortRecordStream(error);
  });
  return createFramedResponse(readable, {
    signal: AbortSignal.any([recordAbortController.signal, request.signal]),
    onCancel: abortRecordStream
  });
}
function createFramedResponse(records, options) {
  const multiplexedStream = createMultiplexedStream(records, options);
  const { status, statusText } = getSerializedResponseState();
  try {
    const response = new Response(multiplexedStream, {
      status,
      statusText,
      headers: {
        "Content-Type": TSS_CONTENT_TYPE_FRAMED_VERSIONED,
        [X_TSS_SERIALIZED]: "true"
      }
    });
    protectResponseHeaders(response, SERIALIZED_FRAMED_HEADERS);
    return response;
  } catch (error) {
    cancelRawStream(multiplexedStream, error);
    throw error;
  }
}
function isNotFoundResponse(error) {
  const { headers, ...rest } = error;
  let responseHeaders;
  if (headers) {
    const copiedHeaders = new Headers(headers);
    copiedHeaders.set("Content-Type", "application/json");
    copiedHeaders.delete(X_TSS_SERIALIZED);
    copiedHeaders.delete(X_TSS_RAW_RESPONSE);
    copiedHeaders.delete("location");
    responseHeaders = copiedHeaders;
  } else responseHeaders = { "Content-Type": "application/json" };
  const response = new Response(JSON.stringify(rest), {
    status: 404,
    headers: responseHeaders
  });
  protectResponseHeaders(response, NOT_FOUND_HEADERS);
  return response;
}
var LINK_PARAM_TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var PRELOAD_AS_VALUES = /* @__PURE__ */ new Set([
  "fetch",
  "font",
  "image",
  "script",
  "style",
  "track"
]);
function buildLinkParam(name, value) {
  if (value === void 0) return name;
  if (LINK_PARAM_TOKEN_RE.test(value)) return `${name}=${value}`;
  return `${name}=${JSON.stringify(value)}`;
}
function serializeEarlyHint(hint) {
  const parts = [`<${hint.href}>`, buildLinkParam("rel", hint.rel)];
  if (hint.as) parts.push(buildLinkParam("as", hint.as));
  if (hint.crossOrigin !== void 0) parts.push(buildLinkParam("crossorigin", hint.crossOrigin || void 0));
  if (hint.type) parts.push(buildLinkParam("type", hint.type));
  if (hint.integrity) parts.push(buildLinkParam("integrity", hint.integrity));
  if (hint.referrerPolicy) parts.push(buildLinkParam("referrerpolicy", hint.referrerPolicy));
  if (hint.fetchPriority) parts.push(buildLinkParam("fetchpriority", hint.fetchPriority));
  return parts.join("; ");
}
function getStringAttr(attrs, name, fallbackName) {
  const value = attrs?.[name] ?? (fallbackName ? attrs?.[fallbackName] : void 0);
  return typeof value === "string" ? value : void 0;
}
function getPreloadAs(attrs) {
  const as = getStringAttr(attrs, "as");
  return as && PRELOAD_AS_VALUES.has(as) ? as : void 0;
}
function addEarlyHintFetchAttrs(hint, attrs) {
  const crossOrigin = getStringAttr(attrs, "crossOrigin", "crossorigin");
  const type = getStringAttr(attrs, "type");
  const integrity = getStringAttr(attrs, "integrity");
  const referrerPolicy = getStringAttr(attrs, "referrerPolicy", "referrerpolicy");
  const fetchPriority = getStringAttr(attrs, "fetchPriority", "fetchpriority");
  if (crossOrigin !== void 0) hint.crossOrigin = crossOrigin;
  if (type) hint.type = type;
  if (integrity) hint.integrity = integrity;
  if (referrerPolicy) hint.referrerPolicy = referrerPolicy;
  if (fetchPriority) hint.fetchPriority = fetchPriority;
}
function linkAttrsToEarlyHint(attrs) {
  const href = getStringAttr(attrs, "href");
  const rel = getStringAttr(attrs, "rel");
  if (!href || !rel) return void 0;
  const relTokens = rel.split(/\s+/);
  let hintRel;
  let hintAs;
  if (relTokens.includes("modulepreload")) {
    hintRel = "modulepreload";
    hintAs = "script";
  } else if (relTokens.includes("stylesheet")) {
    hintRel = "preload";
    hintAs = "style";
  } else if (relTokens.includes("preload")) {
    hintAs = getPreloadAs(attrs);
    if (!hintAs) return void 0;
    hintRel = "preload";
  } else if (relTokens.includes("preconnect")) {
    hintRel = "preconnect";
    hintAs = void 0;
  } else if (relTokens.includes("dns-prefetch")) {
    hintRel = "dns-prefetch";
    hintAs = void 0;
  }
  if (!hintRel) return void 0;
  const hint = {
    href,
    rel: hintRel
  };
  if (hintAs) hint.as = hintAs;
  addEarlyHintFetchAttrs(hint, attrs);
  return hint;
}
function collectStaticHintsFromManifest(manifest2, matchedRoutes) {
  const hints = [];
  for (const route of matchedRoutes) {
    const routeManifest = manifest2.routes[route.id];
    if (!routeManifest) continue;
    for (const link of routeManifest.preloads ?? []) {
      const attrs = getScriptPreloadAttrs(manifest2, link);
      const hint = {
        href: attrs.href,
        rel: attrs.rel,
        as: "script"
      };
      addEarlyHintFetchAttrs(hint, attrs);
      hints.push(hint);
    }
    for (const link of routeManifest.css ?? []) {
      const stylesheetHref = getStylesheetHref(link);
      if (manifest2.inlineCss?.styles[stylesheetHref] !== void 0) continue;
      const resolvedLink = resolveManifestCssLink(link);
      const hint = {
        href: stylesheetHref,
        rel: "preload",
        as: "style"
      };
      if (resolvedLink.crossOrigin !== void 0) hint.crossOrigin = resolvedLink.crossOrigin;
      hints.push(hint);
    }
  }
  return hints;
}
function collectDynamicHintsFromMatches(matches) {
  const hints = [];
  for (const match of matches) {
    const links = match.links;
    if (!Array.isArray(links)) continue;
    for (const link of links) {
      const hint = linkAttrsToEarlyHint(link);
      if (hint) hints.push(hint);
    }
  }
  return hints;
}
function createEarlyHintsEvent(opts) {
  const nextHints = [];
  const nextLinks = [];
  for (const hint of opts.hints) {
    const link = serializeEarlyHint(hint);
    if (opts.sentLinks.has(link)) continue;
    opts.sentLinks.add(link);
    opts.sentHints.push(hint);
    nextHints.push(hint);
    nextLinks.push(link);
  }
  if (!nextHints.length && opts.phase !== "dynamic") return void 0;
  return {
    phase: opts.phase,
    hints: nextHints,
    links: nextLinks,
    allHints: opts.sentHints.slice(),
    allLinks: Array.from(opts.sentLinks)
  };
}
function createResponseLinkHeaderEntries(opts) {
  for (const hint of opts.hints) {
    const link = serializeEarlyHint(hint);
    if (opts.sentLinks.has(link)) continue;
    opts.sentLinks.add(link);
    opts.entries.push({
      phase: opts.phase,
      hint,
      link
    });
  }
}
function getResponseLinkHeaderEntries(opts) {
  if (!opts.filter) return opts.entries.map((entry) => entry.link);
  try {
    const links = [];
    for (const entry of opts.entries) if (opts.filter(entry)) links.push(entry.link);
    return links;
  } catch (err) {
    console.error("Error filtering response Link headers:", err);
    return [];
  }
}
function notifyEarlyHints(phase, event, onEarlyHints) {
  try {
    const result = onEarlyHints(event);
    if (result) Promise.resolve(result).catch((err) => {
      console.error(`Error sending ${phase} early hints:`, err);
    });
  } catch (err) {
    console.error(`Error sending ${phase} early hints:`, err);
  }
}
function getResponseLinkHeaderFilter(responseLinkHeader) {
  if (typeof responseLinkHeader !== "object") return;
  return responseLinkHeader.filter;
}
function appendResponseLinkHeaders(opts) {
  for (const link of getResponseLinkHeaderEntries(opts)) opts.responseHeaders.append("Link", link);
}
function collectResponseLinkHeaderEntries(opts) {
  for (let index = 0; index < opts.event.hints.length; index++) opts.entries.push({
    phase: opts.phase,
    hint: opts.event.hints[index],
    link: opts.event.links[index]
  });
}
function collectEarlyHintsPhase(opts) {
  const event = opts.onEarlyHints ? createEarlyHintsEvent({
    phase: opts.phase,
    hints: opts.hints,
    sentLinks: opts.sentLinks,
    sentHints: opts.sentHints
  }) : void 0;
  if (event) notifyEarlyHints(opts.phase, event, opts.onEarlyHints);
  if (!opts.responseLinkHeaderEntries) return;
  if (event) {
    collectResponseLinkHeaderEntries({
      phase: opts.phase,
      event,
      entries: opts.responseLinkHeaderEntries
    });
    return;
  }
  createResponseLinkHeaderEntries({
    phase: opts.phase,
    hints: opts.hints,
    sentLinks: opts.sentLinks,
    entries: opts.responseLinkHeaderEntries
  });
}
function createEarlyHintsCollector(opts) {
  if (!opts?.onEarlyHints && !opts?.responseLinkHeader) return;
  const sentLinks = /* @__PURE__ */ new Set();
  const sentHints = opts.onEarlyHints ? new Array() : void 0;
  const responseLinkHeaderEntries = opts.responseLinkHeader ? new Array() : void 0;
  const responseLinkHeaderFilter = getResponseLinkHeaderFilter(opts.responseLinkHeader);
  return {
    collectStatic: ({ manifest: manifest2, matchedRoutes }) => {
      if (!matchedRoutes?.length) return;
      collectEarlyHintsPhase({
        phase: "static",
        hints: collectStaticHintsFromManifest(manifest2, matchedRoutes),
        sentLinks,
        sentHints,
        onEarlyHints: opts.onEarlyHints,
        responseLinkHeaderEntries
      });
    },
    collectDynamic: (matches) => {
      collectEarlyHintsPhase({
        phase: "dynamic",
        hints: collectDynamicHintsFromMatches(matches),
        sentLinks,
        sentHints,
        onEarlyHints: opts.onEarlyHints,
        responseLinkHeaderEntries
      });
    },
    appendResponseHeaders: (headers) => {
      if (!responseLinkHeaderEntries?.length) return;
      appendResponseLinkHeaders({
        responseHeaders: headers,
        entries: responseLinkHeaderEntries,
        filter: responseLinkHeaderFilter
      });
    }
  };
}
function normalizeTransformAssetResult(result) {
  if (typeof result === "string") return { href: result };
  return result;
}
function escapeCssString(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\a ").replace(/\r/g, "\\d ").replace(/\f/g, "\\c ");
}
async function transformInlineCssTemplate(options) {
  const { strings, urls } = options.template;
  if (strings.length !== urls.length + 1) throw new Error(`TanStack Start inlineCss template for ${options.stylesheetHref} is invalid`);
  let css = strings[0];
  for (let index = 0; index < urls.length; index++) {
    const transformed = normalizeTransformAssetResult(await options.transformFn({
      kind: "css-url",
      url: urls[index],
      stylesheetHref: options.stylesheetHref
    }));
    css += escapeCssString(transformed.href) + strings[index + 1];
  }
  return css;
}
async function transformInlineCssStyles(inlineCss, transformFn) {
  const transformedStyles = {};
  const transformedEntries = await Promise.all(Object.entries(inlineCss.styles).map(async ([stylesheetHref, css]) => {
    const template = inlineCss.templates?.[stylesheetHref];
    return [stylesheetHref, template ? await transformInlineCssTemplate({
      stylesheetHref,
      template,
      transformFn
    }) : css];
  }));
  for (const [stylesheetHref, css] of transformedEntries) transformedStyles[stylesheetHref] = css;
  return {
    styles: transformedStyles,
    ...inlineCss.templates ? { templates: inlineCss.templates } : {}
  };
}
function resolveTransformAssetsCrossOrigin(config, kind) {
  if (!config) return void 0;
  if (typeof config === "string") return config;
  return config[kind];
}
function isObjectShorthand(transform) {
  return "prefix" in transform;
}
function resolveTransformAssetsConfig(transform) {
  if (typeof transform === "string") {
    const prefix = transform;
    return {
      type: "transform",
      transformFn: ({ url }) => ({ href: `${prefix}${url}` }),
      cache: true
    };
  }
  if (typeof transform === "function") return {
    type: "transform",
    transformFn: transform,
    cache: true
  };
  if (isObjectShorthand(transform)) {
    const { prefix, crossOrigin } = transform;
    return {
      type: "transform",
      transformFn: ({ url, kind }) => {
        const href = `${prefix}${url}`;
        if (kind === "css-url") return { href };
        const co = resolveTransformAssetsCrossOrigin(crossOrigin, kind);
        return co ? {
          href,
          crossOrigin: co
        } : { href };
      },
      cache: true
    };
  }
  if ("createTransform" in transform && transform.createTransform) return {
    type: "createTransform",
    createTransform: transform.createTransform,
    cache: transform.cache !== false
  };
  return {
    type: "transform",
    transformFn: typeof transform.transform === "string" ? (({ url }) => ({ href: `${transform.transform}${url}` })) : transform.transform,
    cache: transform.cache !== false
  };
}
function assignManifestLink(link, next) {
  if (typeof link === "string") return next.crossOrigin ? next : next.href;
  const nextLink = {
    ...link,
    href: next.href
  };
  if (next.crossOrigin) nextLink.crossOrigin = next.crossOrigin;
  else delete nextLink.crossOrigin;
  return nextLink;
}
async function transformManifestAssets(source, transformFn, _opts) {
  const manifest2 = structuredClone(source);
  const inlineCssEnabled = _opts?.inlineCss !== false;
  const scriptTransforms = /* @__PURE__ */ new Map();
  const transformScript = (url) => {
    const cached = scriptTransforms.get(url);
    if (cached) return cached;
    const transformed = Promise.resolve(transformFn({
      url,
      kind: "script"
    })).then(normalizeTransformAssetResult);
    scriptTransforms.set(url, transformed);
    return transformed;
  };
  if (!inlineCssEnabled) delete manifest2.inlineCss;
  else if (manifest2.inlineCss) manifest2.inlineCss = await transformInlineCssStyles(manifest2.inlineCss, transformFn);
  for (const route of Object.values(manifest2.routes)) {
    if (route.preloads?.length) route.preloads = await Promise.all(route.preloads.map(async (link) => {
      const resolved = resolveManifestAssetLink(link);
      const result = await transformScript(resolved.href);
      return assignManifestLink(link, {
        href: result.href,
        crossOrigin: result.crossOrigin
      });
    }));
    if (route.css?.length && !manifest2.inlineCss) route.css = await Promise.all(route.css.map(async (link) => {
      const result = normalizeTransformAssetResult(await transformFn({
        url: resolveManifestCssLink(link).href,
        kind: "stylesheet"
      }));
      return assignManifestLink(link, {
        href: result.href,
        crossOrigin: result.crossOrigin
      });
    }));
    if (route.scripts?.length) for (const script of route.scripts) {
      const src = script.attrs?.src;
      if (typeof src !== "string") continue;
      const result = await transformScript(src);
      script.attrs = {
        ...script.attrs,
        src: result.href
      };
      if (result.crossOrigin) script.attrs.crossOrigin = result.crossOrigin;
      else delete script.attrs.crossOrigin;
    }
  }
  return manifest2;
}
function buildManifest(source, opts) {
  return {
    ...source.scriptFormat ? { scriptFormat: source.scriptFormat } : {},
    ...opts?.inlineCss !== false && source.inlineCss ? { inlineCss: structuredClone(source.inlineCss) } : {},
    routes: { ...source.routes }
  };
}
function getStaticInlineCss(requestInlineCss, handlerInlineCss) {
  if (requestInlineCss !== void 0) return requestInlineCss;
  if (typeof handlerInlineCss === "function") return;
  return handlerInlineCss ?? true;
}
async function resolveInlineCssForRequest(opts) {
  const inlineCss = getStaticInlineCss(opts.requestInlineCss, opts.handlerInlineCss);
  if (inlineCss !== void 0) return inlineCss;
  return await opts.handlerInlineCss({ request: opts.request });
}
function createCachedBaseManifestLoader(loadBaseManifest) {
  let baseManifestPromise;
  return () => {
    if (!baseManifestPromise) baseManifestPromise = loadBaseManifest().catch((error) => {
      baseManifestPromise = void 0;
      throw error;
    });
    return baseManifestPromise;
  };
}
function createFinalManifestTransformResolver(transformAssets, opts) {
  const transformConfig = transformAssets !== void 0 ? resolveTransformAssetsConfig(transformAssets) : void 0;
  const cache = transformConfig ? transformConfig.cache : true;
  const warmup = !!transformAssets && typeof transformAssets === "object" && "warmup" in transformAssets && transformAssets.warmup === true;
  let cachedCreateTransformPromise;
  const clearCachedCreateTransform = () => {
    cachedCreateTransformPromise = void 0;
  };
  return {
    cache,
    warmup,
    clearCachedCreateTransform,
    getTransformFn: async (ctx) => {
      if (!transformConfig) return void 0;
      if (transformConfig.type !== "createTransform") return transformConfig.transformFn;
      if (!cache || false) return transformConfig.createTransform(ctx);
      if (!cachedCreateTransformPromise) cachedCreateTransformPromise = Promise.resolve(transformConfig.createTransform(ctx)).catch((error) => {
        clearCachedCreateTransform();
        throw error;
      });
      return cachedCreateTransformPromise;
    }
  };
}
function createFinalManifestResolver(opts) {
  const finalManifestCache = /* @__PURE__ */ new Map();
  const transformResolver = createFinalManifestTransformResolver(opts.transformAssets);
  const handlerDefaultInlineCss = getStaticInlineCss(void 0, opts.inlineCss);
  const getRequestManifestOptions = async (requestOpts) => {
    const transformFn = await transformResolver.getTransformFn({
      warmup: false,
      request: requestOpts.request
    });
    const inlineCss = await resolveInlineCssForRequest({
      request: requestOpts.request,
      handlerInlineCss: opts.inlineCss,
      requestInlineCss: requestOpts.requestInlineCss
    });
    return {
      getBaseManifest: requestOpts.getBaseManifest,
      transformFn,
      cache: transformResolver.cache,
      inlineCss
    };
  };
  const resolveRequest = async (requestOpts, cache) => {
    return resolveFinalManifest({
      ...await getRequestManifestOptions(requestOpts),
      finalManifestCache: cache
    });
  };
  return {
    warmup: ({ getBaseManifest: getBaseManifest2 }) => warmupFinalManifest({
      enabled: transformResolver.warmup,
      handlerDefaultInlineCss,
      cache: transformResolver.cache,
      finalManifestCache,
      getBaseManifest: getBaseManifest2,
      getTransformFn: () => transformResolver.getTransformFn({ warmup: true }),
      onError: transformResolver.clearCachedCreateTransform
    }),
    resolveCached: (requestOpts) => {
      const inlineCss = getStaticInlineCss(requestOpts.requestInlineCss, opts.inlineCss);
      if (transformResolver.cache && inlineCss !== void 0) {
        const cached = finalManifestCache.get(getFinalManifestCacheKey(inlineCss));
        if (cached) return cached;
      }
      return resolveRequest(requestOpts, finalManifestCache);
    },
    resolveUncached: (requestOpts) => resolveRequest(requestOpts, void 0)
  };
}
function getFinalManifestCacheKey(inlineCss) {
  return inlineCss ? "inline-css" : "linked-css";
}
function cacheFinalManifestPromise(finalManifestCache, cacheKey, promise) {
  const cachedPromise = promise.then((manifest2) => {
    if (finalManifestCache.get(cacheKey) === cachedPromise) finalManifestCache.set(cacheKey, manifest2);
    return manifest2;
  }, (error) => {
    if (finalManifestCache.get(cacheKey) === cachedPromise) finalManifestCache.delete(cacheKey);
    throw error;
  });
  finalManifestCache.set(cacheKey, cachedPromise);
  return cachedPromise;
}
function getOrCreateCachedFinalManifest(finalManifestCache, cacheKey, computeFinalManifest) {
  const cached = finalManifestCache.get(cacheKey);
  if (cached) return cached;
  return cacheFinalManifestPromise(finalManifestCache, cacheKey, Promise.resolve().then(computeFinalManifest));
}
async function buildFinalManifest(opts) {
  return opts.transformFn ? await transformManifestAssets(opts.base, opts.transformFn, { inlineCss: opts.inlineCss }) : buildManifest(opts.base, { inlineCss: opts.inlineCss });
}
async function resolveFinalManifest(opts) {
  const computeFinalManifest = async () => {
    return buildFinalManifest({
      base: await opts.getBaseManifest(),
      transformFn: opts.transformFn,
      inlineCss: opts.inlineCss
    });
  };
  if (opts.finalManifestCache && (!opts.transformFn || opts.cache)) return getOrCreateCachedFinalManifest(opts.finalManifestCache, getFinalManifestCacheKey(opts.inlineCss), computeFinalManifest);
  return computeFinalManifest();
}
function warmupFinalManifest(opts) {
  if (!opts.enabled || opts.handlerDefaultInlineCss === void 0 || !opts.cache) return;
  const inlineCss = opts.handlerDefaultInlineCss;
  const warmupPromise = cacheFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(inlineCss), Promise.resolve().then(async () => {
    const [base, transformFn] = await Promise.all([opts.getBaseManifest(), opts.getTransformFn()]);
    return buildFinalManifest({
      base,
      transformFn,
      inlineCss
    });
  }));
  if (opts.onError) warmupPromise.catch(opts.onError);
  return warmupPromise;
}
var HEADERS = { TSS_SHELL: "X-TSS_SHELL" };
var ServerFunctionSerializationAdapter = createSerializationAdapter({
  key: "$TSS/serverfn",
  test: (v) => {
    if (typeof v !== "function") return false;
    if (!(TSS_SERVER_FUNCTION in v)) return false;
    return !!v[TSS_SERVER_FUNCTION];
  },
  toSerializable: ({ serverFnMeta }) => ({ functionId: serverFnMeta.id }),
  fromSerializable: ({ functionId }) => {
    const fn = async (opts, signal) => {
      const serverFn = await getServerFnById(functionId);
      const result = await serverFn({
        data: opts?.data,
        context: opts?.context,
        method: serverFn.method ?? "GET"
      }, signal);
      if ("error" in result) throw result.error;
      return result.result;
    };
    return fn;
  }
});
function getStartResponseHeaders(router) {
  const headers = new Headers({ "content-type": "text/html; charset=utf-8" });
  const matches = _getRenderedMatches(router.stores.matches.get());
  return matches.some((match) => match.headers) ? mergeHeaders(headers, ...matches.map((match) => match.headers)) : headers;
}
var cachedEntries;
var defaultCsrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var getCachedBaseManifest = createCachedBaseManifestLoader(() => getStartManifest());
var getProdBaseManifest = () => getCachedBaseManifest();
var getBaseManifest = getProdBaseManifest;
var createEarlyHintsForRequest = createEarlyHintsCollector;
async function loadEntries() {
  const [routerEntry, startEntry, pluginAdapters] = await Promise.all([
    import("./router-2Dz9K0ay.mjs").then((n) => n.router),
    import("./start-HYkvq4Ni.mjs"),
    import("./empty-plugin-adapters-BFgPZ6_d.mjs")
  ]);
  return {
    routerEntry,
    startEntry,
    pluginAdapters
  };
}
function getEntries() {
  if (!cachedEntries) cachedEntries = loadEntries().then((entries) => {
    cachedEntries = entries;
    return entries;
  });
  return cachedEntries;
}
var ROUTER_BASEPATH = "/";
var SERVER_FN_BASE = "/_serverFn/";
var IS_PRERENDERING = process.env.TSS_PRERENDERING === "true";
var IS_SHELL_ENV = process.env.TSS_SHELL === "true";
var ERR_NO_RESPONSE = "Internal Server Error";
var ERR_NO_DEFER = "Internal Server Error";
function throwRouteHandlerError() {
  throw new Error(ERR_NO_RESPONSE);
}
function throwIfMayNotDefer() {
  throw new Error(ERR_NO_DEFER);
}
function getResponseFromResult(result) {
  return isSsrResponse(result) || result instanceof Response ? result : result?.response;
}
function disposeResponseResult(result, reason) {
  const response = getResponseFromResult(result);
  if (isSsrResponse(response) || response instanceof Response) disposeSsrResponse(response, reason);
}
function inheritsResponseOwnership(ownership, body) {
  const ownedBody = ownership.response.body;
  return body === ownedBody || ownedBody.locked;
}
function disposeResponseOwnership(ownership, reason) {
  const { response, sourceBody, streamResponse } = ownership;
  streamResponse?.dispose(reason);
  if (!streamResponse || response.body !== sourceBody) response.body.cancel(reason).catch(() => {
  });
}
function getOwnedResponse(ownership) {
  const { response, sourceBody, streamResponse } = ownership;
  if (!streamResponse) return response;
  if (streamResponse.response === response && response.body === sourceBody) return streamResponse;
  if (response.body === sourceBody) return {
    ...streamResponse,
    response
  };
  return {
    ...streamResponse,
    response,
    dispose(reason) {
      disposeResponseOwnership(ownership, reason);
    }
  };
}
function createLateResponseDisposer(signal) {
  return (result) => disposeResponseResult(result, signal.reason);
}
async function executeMiddleware(middlewares, terminal, ctx, signal, event, terminalNext) {
  let index = -1;
  let responseOwnership;
  let returnedDepth = Infinity;
  const disposeAbandonedResult = createLateResponseDisposer(signal);
  const adoptResponse = (exposed, streamResponse) => {
    const current = responseOwnership;
    const body = exposed instanceof Response ? exposed.body : null;
    const response = exposed;
    if (streamResponse && !body && streamResponse !== current?.streamResponse) streamResponse.dispose("Response body dropped by Start reconciliation");
    if (current && current.response === exposed) current.streamResponse ??= streamResponse;
    else if (current && body && inheritsResponseOwnership(current, body)) {
      if (body === current.response.body) transferResponseProtocol(current.response, response);
      current.response = response;
      current.streamResponse ??= streamResponse;
    } else {
      if (current) {
        responseOwnership = void 0;
        disposeResponseOwnership(current, "middleware response replaced");
      }
      responseOwnership = body ? {
        response,
        sourceBody: body,
        streamResponse
      } : void 0;
    }
    ctx.response = exposed;
  };
  const disposeCurrentBody = (reason) => {
    const current = responseOwnership;
    responseOwnership = void 0;
    if (current) disposeResponseOwnership(current, reason);
  };
  const setResponse = (response, caller) => {
    const owned = response !== void 0 && response === responseOwnership?.response;
    const ssrResponse = !owned && isSsrResponse(response) ? response : void 0;
    const exposed = ssrResponse ? ssrResponse.response : response;
    if (returnedDepth <= caller) {
      if (exposed !== ctx.response) disposeResponseResult(response, "late middleware response");
      return;
    }
    if (!owned) adoptResponse(exposed, ssrResponse?.serverSsrCleanup === "stream" ? ssrResponse : void 0);
    if (exposed instanceof Response) {
      const reconciled = reconcileResponse(exposed, event, disposeCurrentBody);
      if (reconciled !== exposed) adoptRebuilt(exposed, reconciled);
    }
  };
  const adoptRebuilt = (exposed, rebuilt) => {
    const current = responseOwnership;
    if (current?.response === exposed && rebuilt.body) {
      current.response = rebuilt;
      ctx.response = rebuilt;
    } else adoptResponse(rebuilt);
  };
  let nextPromise;
  function next(nextCtx) {
    const result = runNext(index, nextCtx);
    nextPromise = result;
    return result;
  }
  async function runNext(caller, nextCtx) {
    signal.throwIfAborted();
    if (nextCtx) {
      if (nextCtx.context) ctx.context = safeObjectMerge(ctx.context, nextCtx.context);
      const keys = Object.keys(nextCtx);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (key === "response") setResponse(nextCtx.response, caller);
        else if (key !== "context") ctx[key] = nextCtx[key];
      }
    }
    const depth = ++index;
    const isTerminal = depth === middlewares.length;
    const middleware = depth < middlewares.length ? middlewares[depth] : isTerminal ? terminal : void 0;
    const middlewareNext = isTerminal && terminalNext ? terminalNext : next;
    if (!middleware) return ctx;
    let result;
    try {
      const pending = middleware({
        ...ctx,
        next: middlewareNext
      });
      if (nextPromise && pending === nextPromise) {
        nextPromise = void 0;
        result = await pending;
        signal.throwIfAborted();
      } else if (!isPromise(pending)) {
        result = pending;
        signal.throwIfAborted();
      } else result = await waitForReason(pending, signal, disposeAbandonedResult, disposeAbandonedResult);
    } catch (err) {
      if (depth < returnedDepth) returnedDepth = depth;
      if (returnedDepth > caller) adoptResponse(ctx.response);
      if (signal.aborted) {
        if (result !== void 0) disposeAbandonedResult(result);
        if (err !== signal.reason) disposeAbandonedResult(err);
        throw signal.reason;
      }
      if (err instanceof Response) {
        setResponse(ctx.handlerType === "serverFn" ? toThrownServerFnResponse(err) : err, caller);
        return ctx;
      }
      throw err;
    }
    if (depth < returnedDepth) returnedDepth = depth;
    if (isTerminal && terminalNext && !result) throwRouteHandlerError();
    if (isTerminal && !terminalNext && result instanceof DeferredResponse) {
      if (returnedDepth > caller) {
        adoptResponse(void 0);
        adoptResponse(result.createResponse(event));
      }
      return ctx;
    }
    if (result && result !== ctx) {
      const response = getResponseFromResult(result);
      if (response !== void 0) {
        if (ctx.response !== responseOwnership?.response && ctx.response !== response && returnedDepth > caller) adoptResponse(ctx.response);
        setResponse(response, caller);
      } else setResponse(ctx.response, caller);
      if (returnedDepth > caller && response !== result && result.context && result.context !== ctx.context) ctx.context = safeObjectMerge(ctx.context, result.context);
    } else setResponse(ctx.response, caller);
    return ctx;
  }
  try {
    await runNext(-1);
    let response = ctx.response;
    if (!response) throwRouteHandlerError();
    if (signal.aborted) throw signal.reason;
    returnedDepth = -1;
    if (middlewares.length && ctx.handlerType === "serverFn") {
      const restored = restoreResponseProtocol(response, event);
      if (restored !== response) {
        adoptRebuilt(response, restored);
        response = restored;
      }
    }
    return responseOwnership ? getOwnedResponse(responseOwnership) : response;
  } catch (err) {
    returnedDepth = -1;
    if (responseOwnership) disposeResponseOwnership(responseOwnership, signal.aborted ? signal.reason : err);
    throw err;
  }
}
function createStartHandler(cbOrOptions) {
  const handlerOptions = typeof cbOrOptions === "function" ? {} : cbOrOptions;
  const cb = typeof cbOrOptions === "function" ? cbOrOptions : cbOrOptions.handler;
  const finalManifestResolver = createFinalManifestResolver({
    ...handlerOptions
  });
  const resolveManifestForRequest = finalManifestResolver.resolveCached;
  finalManifestResolver.warmup({ getBaseManifest: () => getBaseManifest() });
  const startRequestResolver = async (request, requestOpts, event) => {
    const signal = request.signal;
    let router;
    let routerPromise;
    let responseOwnsCleanup = false;
    let response;
    try {
      signal.throwIfAborted();
      const requestUrl = event.requestUrl;
      let url = requestUrl;
      const pathname = url.pathname;
      if (!SERVER_FN_BASE || !pathname.startsWith(SERVER_FN_BASE) || pathname.includes("%") || pathname.startsWith("//")) {
        const normalized = getNormalizedURL(requestUrl);
        url = normalized.url;
        if (normalized.handledProtocolRelativeURL) return finalizeResponse(Response.redirect(url, 308), event);
      }
      const pendingEntries = getEntries();
      const entries = isPromise(pendingEntries) ? await waitForReason(pendingEntries, signal) : pendingEntries;
      const isServerFnRequest = !!SERVER_FN_BASE && url.pathname.startsWith(SERVER_FN_BASE);
      const startInstance = entries.startEntry.startInstance;
      let startOptions;
      if (startInstance) {
        const pendingStartOptions = startInstance.getOptions();
        startOptions = isPromise(pendingStartOptions) ? await waitForReason(pendingStartOptions, signal) : pendingStartOptions;
        signal.throwIfAborted();
      } else startOptions = {};
      const { hasPluginAdapters, pluginSerializationAdapters } = entries.pluginAdapters;
      const serializationAdapters = [
        ...startOptions.serializationAdapters || [],
        ...hasPluginAdapters ? pluginSerializationAdapters : [],
        ServerFunctionSerializationAdapter
      ];
      const requestStartOptions = {
        ...startOptions,
        requestMiddleware: startInstance ? startOptions.requestMiddleware : isServerFnRequest ? [defaultCsrfMiddleware] : void 0,
        serializationAdapters
      };
      const requestMiddleware = requestStartOptions.requestMiddleware;
      let executedRequestMiddlewares;
      let flattenedRequestMiddlewares = [];
      if (requestMiddleware?.length) {
        executedRequestMiddlewares = /* @__PURE__ */ new Set();
        flattenedRequestMiddlewares = flattenMiddlewares(requestMiddleware, void 0, executedRequestMiddlewares);
      }
      const getRouter = () => {
        routerPromise ??= (async () => {
          signal.throwIfAborted();
          const routerUrl = url === requestUrl ? getNormalizedURL(url).url : url;
          const pendingRouter = entries.routerEntry.getRouter();
          const requestRouter = isPromise(pendingRouter) ? await waitForReason(pendingRouter, signal) : pendingRouter;
          let isShell = IS_SHELL_ENV;
          if (IS_PRERENDERING && !isShell) isShell = request.headers.get(HEADERS.TSS_SHELL) === "true";
          const history = createServerHistory(routerUrl.pathname + routerUrl.search + routerUrl.hash);
          requestRouter.update({
            history,
            isShell,
            isPrerendering: IS_PRERENDERING,
            origin: requestRouter.options.origin ?? routerUrl.origin,
            defaultSsr: requestStartOptions.defaultSsr,
            serializationAdapters: requestRouter.options.serializationAdapters?.length ? [...requestStartOptions.serializationAdapters, ...requestRouter.options.serializationAdapters] : requestStartOptions.serializationAdapters,
            basepath: ROUTER_BASEPATH
          });
          router = requestRouter;
          return requestRouter;
        })();
        return routerPromise;
      };
      const handlerType = isServerFnRequest ? "serverFn" : "router";
      const startContext = {
        getRouter,
        startOptions: requestStartOptions,
        request,
        executedRequestMiddlewares,
        handlerType
      };
      let terminal;
      if (isServerFnRequest) {
        if (false) ;
        const serverFnId = url.pathname.slice(SERVER_FN_BASE.length).split("/")[0];
        if (!serverFnId) throw new Error("Invalid server action param for serverFnId");
        terminal = ({ context }) => runWithStartContext({
          ...startContext,
          contextAfterGlobalMiddlewares: context
        }, () => handleServerAction({
          request,
          serverFnId
        }));
      } else {
        const executeRouter = async (serverContext, matchedRoutes, routerInstance) => {
          if (!/(^|,)\s*(\*\/\*|text\/html)/.test(request.headers.get("Accept") || "*/*")) return normalizeSsrResponse(Response.json({ error: "Only HTML requests are supported here" }, { status: 406 }));
          const pendingManifest = resolveManifestForRequest({
            request,
            requestInlineCss: requestOpts?.inlineCss,
            getBaseManifest: () => getBaseManifest(matchedRoutes)
          });
          const manifest2 = isPromise(pendingManifest) ? await waitForReason(pendingManifest, signal) : pendingManifest;
          const earlyHints = createEarlyHintsForRequest(requestOpts);
          earlyHints?.collectStatic({
            manifest: manifest2,
            matchedRoutes
          });
          const storedStartContext = getStartContext({ throwIfNotFound: false });
          attachRouterServerSsrUtils({
            router: routerInstance,
            manifest: manifest2,
            getRequestAssets: () => storedStartContext?.requestAssets
          });
          routerInstance.options.additionalContext = { serverContext };
          await routerInstance.load({
            _signal: signal,
            _skipLocationUpdate: true
          });
          signal.throwIfAborted();
          if (routerInstance._serverResult?.type === "redirect") return normalizeSsrResponse(routerInstance._serverResult.redirect);
          earlyHints?.collectDynamic(_getRenderedMatches(routerInstance.stores.matches.get()));
          await routerInstance.serverSsr.dehydrate({
            requestAssets: storedStartContext?.requestAssets,
            signal
          });
          signal.throwIfAborted();
          const responseHeaders = getStartResponseHeaders(routerInstance);
          earlyHints?.appendResponseHeaders(responseHeaders);
          signal.throwIfAborted();
          return normalizeSsrResponse(await cb({
            request,
            router: routerInstance,
            responseHeaders
          }));
        };
        terminal = ({ context }) => runWithStartContext({
          ...startContext,
          contextAfterGlobalMiddlewares: context
        }, () => handleServerRoutes({
          getRouter,
          request,
          executeRouter,
          context,
          executedRequestMiddlewares,
          signal,
          event
        }));
      }
      const middlewareCtx = {
        request,
        pathname: url.pathname,
        handlerType,
        context: createNullProtoObject(requestOpts?.context)
      };
      let middlewareResponse;
      try {
        if (!isServerFnRequest && flattenedRequestMiddlewares.length === 0) middlewareResponse = await terminal(middlewareCtx);
        else middlewareResponse = await executeMiddleware(flattenedRequestMiddlewares.map((d) => d.options.server), terminal, middlewareCtx, signal, event);
      } catch (error) {
        if (signal.aborted) throw error;
        if (error instanceof Response) middlewareResponse = reconcileResponse(error, event);
        else if (!isServerFnRequest) throw error;
        else {
          const disposeLate = createLateResponseDisposer(signal);
          middlewareResponse = await waitForReason(runWithStartContext({
            ...startContext,
            contextAfterGlobalMiddlewares: middlewareCtx.context
          }, () => createServerFnErrorResponse(error)), signal, disposeLate, disposeLate);
          middlewareResponse = reconcileResponse(middlewareResponse, event);
        }
      }
      let result;
      try {
        result = normalizeSsrResponse(middlewareResponse);
        if (isRedirect(result.response)) result = await handleRedirectResponse(result, getRouter, signal, isServerFnRequest && request.headers.get("x-tsr-serverFn") === "true", event);
        if (request.method === "HEAD" && result.response.body !== null) {
          const source = result.response;
          result = stripSsrResponseBody(result, "HEAD body stripped");
          transferResponseMetadata(source, result.response);
        }
      } catch (error) {
        disposeResponseResult(middlewareResponse, signal.aborted ? signal.reason : error);
        throw error;
      }
      bindSsrResponseToRequest(router, result, signal);
      signal.throwIfAborted();
      responseOwnsCleanup = result.serverSsrCleanup === "stream";
      response = result.response;
    } finally {
      if (router?.serverSsr && !responseOwnsCleanup) {
        router.serverSsr.cleanup();
        if (response) response = finalizeResponse(response, event);
      }
    }
    return response;
  };
  return withStartRequest(startRequestResolver);
}
var relativeRedirectProtocols = /* @__PURE__ */ new Set();
var SERIALIZED_REDIRECT_HEADERS = /* @__PURE__ */ new Map([
  ["content-type", "application/json"],
  ["location", null],
  [X_TSS_RAW_RESPONSE, null],
  [X_TSS_SERIALIZED, null]
]);
async function handleRedirectResponse(ssrResponse, getRouter, signal, serializeRedirect, event) {
  signal.throwIfAborted();
  const redirect = ssrResponse.response;
  if (!isRedirect(redirect)) return ssrResponse;
  const opts = redirect.options;
  const href = redirect.headers.get("Location") || opts.href;
  if (!href && opts.to && typeof opts.to === "string" && !opts.to.startsWith("/")) throw new Error(`Server side redirects must use absolute paths via the 'href' or 'to' options. The redirect() method's "to" property accepts an internal path only. Use the "href" property to provide an external URL. Received: ${JSON.stringify(opts)}`);
  if (!href && [
    "params",
    "search",
    "hash"
  ].some((d) => typeof opts[d] === "function")) throw new Error(`Server side redirects must use static search, params, and hash values and do not support functional values. Received functional values for: ${Object.keys(opts).filter((d) => typeof opts[d] === "function").map((d) => `"${d}"`).join(", ")}`);
  signal.throwIfAborted();
  if (href && !isDangerousProtocol(href, relativeRedirectProtocols)) {
    opts.href = href;
    redirect.headers.set("Location", href);
  } else {
    const router = await getRouter();
    signal.throwIfAborted();
    router.resolveRedirect(redirect);
  }
  if (serializeRedirect) {
    const redirectOptions = { ...opts };
    delete redirectOptions.headers;
    redirectOptions.isSerializedRedirect = true;
    const responseHeaders = new Headers(redirect.headers);
    responseHeaders.set("content-type", "application/json");
    responseHeaders.delete("location");
    responseHeaders.delete(X_TSS_RAW_RESPONSE);
    responseHeaders.delete(X_TSS_SERIALIZED);
    const body = JSON.stringify(redirectOptions);
    if (body === void 0) throw new TypeError("Value is not JSON serializable");
    disposeSsrResponse(ssrResponse, "redirect response replaced");
    return {
      response: createFinalizedResponse(body, responseHeaders, SERIALIZED_REDIRECT_HEADERS, event),
      serverSsrCleanup: "none"
    };
  }
  ssrResponse.response = finalizeResponse(redirect, event);
  return ssrResponse;
}
function withParsedParams(handler, matchedRoutes) {
  if (!matchedRoutes.some((route) => route.options.params?.parse ?? route.options.parseParams)) return handler;
  return (ctx) => {
    const params = Object.assign(/* @__PURE__ */ Object.create(null), ctx.params);
    for (const route of matchedRoutes) {
      const parse = route.options.params?.parse ?? route.options.parseParams;
      if (parse) Object.assign(params, parse(params));
    }
    return handler({
      ...ctx,
      params
    });
  };
}
async function handleServerRoutes({ getRouter, request, executeRouter, context, executedRequestMiddlewares, signal, event }) {
  const router = await getRouter();
  const { pathname } = router.latestLocation;
  const [matchedRoutes, rawParams, foundRoute] = router.getMatchedRoutes(pathname);
  const isExactMatch = foundRoute && rawParams["**"] === void 0;
  const routeMiddlewares = [];
  let terminalHandler = (ctx) => executeRouter(ctx.context, matchedRoutes, router);
  let terminalNext;
  for (const route of matchedRoutes) {
    const serverMiddleware = route.options.server?.middleware;
    if (serverMiddleware) {
      const flattened = flattenMiddlewares(serverMiddleware);
      for (const m of flattened) if (!executedRequestMiddlewares?.has(m)) routeMiddlewares.push(m.options.server);
    }
  }
  const server2 = foundRoute?.options.server;
  if (server2?.handlers && isExactMatch) {
    const handlers = typeof server2.handlers === "function" ? server2.handlers({ createHandlers: (d) => d }) : server2.handlers;
    const requestMethod = request.method.toUpperCase();
    const handler = requestMethod === "HEAD" ? handlers["HEAD"] ?? handlers["GET"] ?? handlers["ANY"] : handlers[requestMethod] ?? handlers["ANY"];
    if (handler) {
      const mayDefer = !!foundRoute.options.component;
      if (typeof handler !== "function") {
        if (handler.middleware?.length) {
          const handlerMiddlewares = flattenMiddlewares(handler.middleware);
          for (const m of handlerMiddlewares) routeMiddlewares.push(m.options.server);
        }
      }
      const routeHandler = typeof handler === "function" ? handler : handler.handler;
      if (routeHandler) {
        const parsedHandler = withParsedParams(routeHandler, matchedRoutes);
        if (!mayDefer) {
          terminalHandler = parsedHandler;
          terminalNext = throwIfMayNotDefer;
        } else routeMiddlewares.push(parsedHandler);
      }
    }
  }
  const response = await executeMiddleware(routeMiddlewares, terminalHandler, {
    request,
    context,
    params: rawParams,
    pathname,
    handlerType: "router"
  }, signal, event, terminalNext);
  return normalizeSsrResponse(response);
}
const fetch = createStartHandler(defaultStreamHandler);
const createServerEntry = createServerEntry$1;
const server = createServerEntry({ fetch });
export {
  TSS_SERVER_FUNCTION,
  createServerEntry,
  createServerFn,
  server as default,
  getRequestHeaders,
  getServerFnById
};
