globalThis.__nitro_main__ = import.meta.url;
import { N as NodeResponse, s as serve } from "./_libs/srvx.mjs";
import { d as defineHandler, H as HTTPError, t as toEventHandler, a as defineLazyEventHandler, h as headers, b as H3Core, m as memoizeRouteRulesMatcher, c as createMatcherFromFind, e as composeMiddleware } from "./_libs/h3.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "./_libs/rou3.mjs";
if (globalThis.Response !== NodeResponse) globalThis.Response = NodeResponse;
function e$1(t3, n2, r2, i2) {
  for (let a2 = r2; a2 < t3.length; a2 += 1) try {
    let r3 = i2 ? i2.run(() => t3[a2](...n2)) : t3[a2](...n2);
    if (r3 && typeof r3.then == `function`) return Promise.resolve(r3).then(() => e$1(t3, n2, a2 + 1, i2));
  } catch (e2) {
    return Promise.reject(e2);
  }
}
var t$1 = class t {
  _hooks;
  constructor() {
    this._hooks = {};
  }
  hook(e2, t3) {
    return !e2 || typeof t3 != `function` ? () => {
    } : (this._hooks[e2] = this._hooks[e2] || [], this._hooks[e2].push(t3), () => {
      t3 &&= (this.removeHook(e2, t3), void 0);
    });
  }
  removeHook(e2, t3) {
    let n2 = this._hooks[e2];
    if (n2) {
      let r2 = n2.indexOf(t3);
      r2 !== -1 && n2.splice(r2, 1), n2.length === 0 && (this._hooks[e2] = void 0);
    }
  }
  callHook(t3, ...n2) {
    let r2 = this._hooks[t3];
    if (r2 && r2.length !== 0) return e$1(r2.slice(), n2, 0);
  }
};
const e = /%2f/gi;
function t2(e2 = ``) {
  try {
    return decodeURIComponent(`` + e2);
  } catch {
    return `` + e2;
  }
}
function n(n2) {
  return t2(n2.replace(e, `%252F`));
}
const r = /\/$|\/\?|\/#/, i = /^\.?\//;
function a(e2 = ``, t3) {
  return t3 ? r.test(e2) : e2.endsWith(`/`);
}
function o(e2 = ``, t3) {
  return (a(e2) ? e2.slice(0, -1) : e2) || `/`;
}
function s(e2 = ``, t3) {
  return e2.endsWith(`/`) ? e2 : e2 + `/`;
}
function c(e2 = ``) {
  return e2.startsWith(`/`);
}
function l(e2 = ``) {
  return c(e2) ? e2 : `/` + e2;
}
function u(e2) {
  return e2 && e2 !== `/`;
}
function d(e2, ...t3) {
  let n2 = e2 || ``;
  for (let e3 of t3.filter((e4) => u(e4))) if (n2) {
    let t4 = e3.replace(i, ``);
    n2 = s(n2) + t4;
  } else n2 = e3;
  return n2;
}
const assets = {
  "/assets/BarChart-BvBHtA_h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3a9d-jhsm05cosMzUpudXaOBz6dVokUo"',
    "mtime": "2026-12-08T18:22:23.551Z",
    "size": 15005,
    "path": "../public/assets/BarChart-BvBHtA_h.js"
  },
  "/assets/_protected-BPoVjnVf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5cb8-j80G2ahDScRn6UeksTeVXfUI4OE"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 23736,
    "path": "../public/assets/_protected-BPoVjnVf.js"
  },
  "/assets/auth-B1DJw1qc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"95-0Aq73jpfv4iKmrTEUrNy9YcdRc0"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 149,
    "path": "../public/assets/auth-B1DJw1qc.js"
  },
  "/assets/card-zw_lXxcx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"45b-qAXdIpJ1iZmu6uKspzoniVxXfqw"',
    "mtime": "2026-12-08T18:22:23.552Z",
    "size": 1115,
    "path": "../public/assets/card-zw_lXxcx.js"
  },
  "/assets/checkbox-CECh1ctG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10ef-IY/FgQtVvy3lUXGPnwk8q0qxn+I"',
    "mtime": "2026-12-08T18:22:23.551Z",
    "size": 4335,
    "path": "../public/assets/checkbox-CECh1ctG.js"
  },
  "/assets/client-DuVM3fZv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"61f9-7uLkfXlRee80jDXDJXovQEvBLkk"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 25081,
    "path": "../public/assets/client-DuVM3fZv.js"
  },
  "/assets/confirm-email-BXfI4JvV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-3aqN4L3Y5/niAqQ4+gwfjf+U0AY"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 75,
    "path": "../public/assets/confirm-email-BXfI4JvV.js"
  },
  "/assets/dashboard-DQe-oNQ_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"137f-kLYAU+4CMvYspwsOFEYb/601YL8"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 4991,
    "path": "../public/assets/dashboard-DQe-oNQ_.js"
  },
  "/assets/dumbbell-DzsWxhWm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"231-YRbcSk0cZmUvaxj1NnwbnR3er/0"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 561,
    "path": "../public/assets/dumbbell-DzsWxhWm.js"
  },
  "/assets/exercise-Ba3vWxPW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c5bd-YfCDjUpYzKo1aHVWQoHnizoEgHM"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 50621,
    "path": "../public/assets/exercise-Ba3vWxPW.js"
  },
  "/assets/globals-9FE-JbNr.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1bf1c-Ir+NJXHv74mClJpaJFGkb5qOYQ8"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 114460,
    "path": "../public/assets/globals-9FE-JbNr.css"
  },
  "/assets/habits-Wsy39TiB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e5ac-B+8dQ5RAFD7zeTd5OdCU4OTfPwU"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 58796,
    "path": "../public/assets/habits-Wsy39TiB.js"
  },
  "/assets/index-1IiLbuj9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1497-kP21YcDcI8vFML4rZIQ8Cckfohc"',
    "mtime": "2026-12-08T18:22:23.552Z",
    "size": 5271,
    "path": "../public/assets/index-1IiLbuj9.js"
  },
  "/assets/index-CDnCv-aS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f0-xLdEyai8+LClwzItlMUsePRxN/Y"',
    "mtime": "2026-12-08T18:22:23.552Z",
    "size": 496,
    "path": "../public/assets/index-CDnCv-aS.js"
  },
  "/assets/index-CDzpacl8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cd4f-QdpC8rXuIZBUVhu4zLvcES04L9k"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 52559,
    "path": "../public/assets/index-CDzpacl8.js"
  },
  "/assets/index-CUTAKzyO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"85ebd-4Uf9UqXf81T4k5pd00EvYp3sGro"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 548541,
    "path": "../public/assets/index-CUTAKzyO.js"
  },
  "/assets/lexend-latin-400-normal-CHypAkT3.woff": {
    "type": "font/woff",
    "etag": '"47a0-aL+TUz4LIa/jVGWJDSNdOPa8DaQ"',
    "mtime": "2026-12-08T18:22:23.548Z",
    "size": 18336,
    "path": "../public/assets/lexend-latin-400-normal-CHypAkT3.woff"
  },
  "/assets/lexend-latin-400-normal-CwRJVcUA.woff2": {
    "type": "font/woff2",
    "etag": '"388c-Caxiq7UNRXnSlcux7f9zM5atXRI"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 14476,
    "path": "../public/assets/lexend-latin-400-normal-CwRJVcUA.woff2"
  },
  "/assets/lexend-latin-500-normal-D9x1QWTH.woff": {
    "type": "font/woff",
    "etag": '"4904-LeYi50lZNRINcJDgwSCxGzPNAhk"',
    "mtime": "2026-12-08T18:22:23.548Z",
    "size": 18692,
    "path": "../public/assets/lexend-latin-500-normal-D9x1QWTH.woff"
  },
  "/assets/lexend-latin-500-normal-Dl-X5nog.woff2": {
    "type": "font/woff2",
    "etag": '"3a10-jvSrEds7FSQ/JlNxGfOgdA5WNEs"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 14864,
    "path": "../public/assets/lexend-latin-500-normal-Dl-X5nog.woff2"
  },
  "/assets/lexend-latin-600-normal-DSBzZxpA.woff": {
    "type": "font/woff",
    "etag": '"48dc-7UYUllaWJ6Afoa/wGhY+9uGBQck"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 18652,
    "path": "../public/assets/lexend-latin-600-normal-DSBzZxpA.woff"
  },
  "/assets/lexend-latin-600-normal-DdvlkEkX.woff2": {
    "type": "font/woff2",
    "etag": '"3a08-uQvTblBXzaqfQDJ5OdwluZQ1mio"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 14856,
    "path": "../public/assets/lexend-latin-600-normal-DdvlkEkX.woff2"
  },
  "/assets/lexend-latin-700-normal-DVyJlN8t.woff": {
    "type": "font/woff",
    "etag": '"4894-ii+he3D88KW8FhGUsCoo/uq+LUQ"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 18580,
    "path": "../public/assets/lexend-latin-700-normal-DVyJlN8t.woff"
  },
  "/assets/lexend-latin-700-normal-DqO8md6r.woff2": {
    "type": "font/woff2",
    "etag": '"39d8-hyZUz+zZUMNIO+71dBENUPpQjhI"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 14808,
    "path": "../public/assets/lexend-latin-700-normal-DqO8md6r.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2": {
    "type": "font/woff2",
    "etag": '"3358-4sU5V8exkeXQLgDRg3E0gMzQ/Gw"',
    "mtime": "2026-12-08T18:22:23.545Z",
    "size": 13144,
    "path": "../public/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff": {
    "type": "font/woff",
    "etag": '"4748-VP3pij7gWAeDTtquvrL0lVOac0w"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 18248,
    "path": "../public/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff"
  },
  "/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2": {
    "type": "font/woff2",
    "etag": '"35c0-8r4O7bCInLHrfNakdLIVem5UG/M"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 13760,
    "path": "../public/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2"
  },
  "/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff": {
    "type": "font/woff",
    "etag": '"4908-V8FCsZpFoyHxcjX3ljfo4lk14Vs"',
    "mtime": "2026-12-08T18:22:23.548Z",
    "size": 18696,
    "path": "../public/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff"
  },
  "/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff": {
    "type": "font/woff",
    "etag": '"4900-8tND/4IvXzCQ/cEjrxh+1ielczo"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 18688,
    "path": "../public/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff"
  },
  "/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2": {
    "type": "font/woff2",
    "etag": '"3570-AzY88hrjBVMyJrnlmgTVjwlMyZA"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 13680,
    "path": "../public/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2": {
    "type": "font/woff2",
    "etag": '"358c-GwjJR4XZjPU+POZzH3YhZEapeY0"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 13708,
    "path": "../public/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff": {
    "type": "font/woff",
    "etag": '"48d8-otN3PVoI0yafJM5jCvzsI+fP52g"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 18648,
    "path": "../public/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff"
  },
  "/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2": {
    "type": "font/woff2",
    "etag": '"1440-QCExfm4zDmRHpuMFztYmIbqqZfE"',
    "mtime": "2026-12-08T18:22:23.545Z",
    "size": 5184,
    "path": "../public/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2"
  },
  "/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff": {
    "type": "font/woff",
    "etag": '"1b5c-OgJo1n3jO6zePPBgPi22gYiwhNk"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 7004,
    "path": "../public/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff"
  },
  "/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2": {
    "type": "font/woff2",
    "etag": '"15a4-2AMmyYgvTYEpxiSGcEX9p+I5IkY"',
    "mtime": "2026-12-08T18:22:23.545Z",
    "size": 5540,
    "path": "../public/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2"
  },
  "/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff": {
    "type": "font/woff",
    "etag": '"1cc0-tBOC8NEjWRB7MSkzst7wVXYzrNE"',
    "mtime": "2026-12-08T18:22:23.547Z",
    "size": 7360,
    "path": "../public/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff"
  },
  "/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff": {
    "type": "font/woff",
    "etag": '"1cc8-EV46nkysXZRmuT3AsuwJwxkHObY"',
    "mtime": "2026-12-08T18:22:23.548Z",
    "size": 7368,
    "path": "../public/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff"
  },
  "/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2": {
    "type": "font/woff2",
    "etag": '"15c8-7Q95GVx7Ny9kkuDT3Y7OvZ+NEVQ"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 5576,
    "path": "../public/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2": {
    "type": "font/woff2",
    "etag": '"15d8-XDAY8q3papUU4IDKt76TToKopVE"',
    "mtime": "2026-12-08T18:22:23.546Z",
    "size": 5592,
    "path": "../public/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff": {
    "type": "font/woff",
    "etag": '"1cd0-ohkDVxYONaixCVvjrewTq5Q1Sb0"',
    "mtime": "2026-12-08T18:22:23.549Z",
    "size": 7376,
    "path": "../public/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff"
  },
  "/assets/login-BBtUQwSt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-3aqN4L3Y5/niAqQ4+gwfjf+U0AY"',
    "mtime": "2026-12-08T18:22:23.552Z",
    "size": 75,
    "path": "../public/assets/login-BBtUQwSt.js"
  },
  "/assets/profile-D7Z0PxMu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"969-9Xe54coKHqquPBAZtiamo3FnQJc"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 2409,
    "path": "../public/assets/profile-D7Z0PxMu.js"
  },
  "/assets/reset-password-Bdl8koSr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-3aqN4L3Y5/niAqQ4+gwfjf+U0AY"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 75,
    "path": "../public/assets/reset-password-Bdl8koSr.js"
  },
  "/assets/routes-v7bW27A7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"efd-NLqMmMq/uvIyQ7TUwHGa3K3uA70"',
    "mtime": "2026-12-08T18:22:23.550Z",
    "size": 3837,
    "path": "../public/assets/routes-v7bW27A7.js"
  },
  "/assets/separator-DJu7E9Qc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3c1-OPnbBx0MWgsv8wIOF4FdG+mTW6w"',
    "mtime": "2026-12-08T18:22:23.551Z",
    "size": 961,
    "path": "../public/assets/separator-DJu7E9Qc.js"
  },
  "/assets/signup-BAhXIpew.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-3aqN4L3Y5/niAqQ4+gwfjf+U0AY"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 75,
    "path": "../public/assets/signup-BAhXIpew.js"
  },
  "/assets/tabs-Bi8yV1wL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"66996-gPI5t7icYYX8KHXemz/3fNluOUU"',
    "mtime": "2026-12-08T18:22:23.552Z",
    "size": 420246,
    "path": "../public/assets/tabs-Bi8yV1wL.js"
  },
  "/assets/todos-Bqyzzbg_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"21053-8A3ooN0yUAw6g3CuNaOgb/tFDpg"',
    "mtime": "2026-12-08T18:22:23.551Z",
    "size": 135251,
    "path": "../public/assets/todos-Bqyzzbg_.js"
  },
  "/assets/update-password-sskFtU1u.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-3aqN4L3Y5/niAqQ4+gwfjf+U0AY"',
    "mtime": "2026-12-08T18:22:23.553Z",
    "size": 75,
    "path": "../public/assets/update-password-sskFtU1u.js"
  },
  "/favicon.svg": {
    "type": "image/svg+xml",
    "etag": '"38a-p4C+orRuqUMai9ceCaFaRGmbgRk"',
    "mtime": "2026-08-22T13:45:03.503Z",
    "size": 906,
    "path": "../public/favicon.svg"
  }
};
function readAsset(id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== "ENOENT") {
      throw error;
    }
  });
}
const publicAssetBases = { "/assets/": { "maxAge": 31536e3 } };
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function getAsset(id) {
  return assets[id];
}
function hasAsset(id = "") {
  return !!(assets[id] || assets[id + ".gz"] || assets[id + ".br"] || assets[id + ".zst"]);
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
  gzip: ".gz",
  br: ".br",
  zstd: ".zst"
};
const noCacheHeaders = { "cache-control": "no-store" };
var static_default = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) return;
  const path = l(o(event.url.pathname));
  let id = path.includes("%") ? n(path) : path;
  if (!hasAsset(id) && !hasAsset(d(id, "index.html")) && !isPublicAssetURL(id)) return;
  let asset;
  const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((entry) => {
    const [name, ...parameters] = entry.split(";");
    const quality = parameters.map((parameter) => parameter.trim().split("=")).find(([key]) => key.toLowerCase() === "q")?.[1];
    const weight = quality === void 0 ? 1 : Number.parseFloat(quality);
    return {
      ext: EncodingMap[name.trim().toLowerCase()],
      weight: Number.isNaN(weight) ? 1 : weight
    };
  }).filter((entry) => entry.ext && entry.weight > 0).sort((a2, b) => b.weight - a2.weight || (a2.ext < b.ext ? -1 : a2.ext > b.ext ? 1 : 0)).map((entry) => entry.ext), ""];
  for (const encoding of encodings) for (const _id of [id + encoding, d(id, "index.html" + encoding)]) {
    const _asset = getAsset(_id);
    if (_asset) {
      asset = _asset;
      id = _id;
      break;
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) throw new HTTPError({
      status: 404,
      headers: noCacheHeaders
    });
    return;
  }
  if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
  if (event.req.headers.get("if-none-match") === asset.etag) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) event.res.headers.set("Content-Type", asset.type);
  if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
  if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then((resolved) => assertAssetData(resolved)) : assertAssetData(data);
});
function assertAssetData(data) {
  if (data === null || data === void 0) throw new HTTPError({
    status: 404,
    headers: noCacheHeaders
  });
  return data;
}
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = { route: "/assets/**", rank: 0, rules: [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }] };
  return (m, p) => {
    let r2 = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
    let s2 = p.split("/");
    let l2 = s2.length;
    let _w;
    if (l2 > 1) {
      if (s2[1] === "assets") {
        r2.push(l2 > 2 ? { data: $0, params: { "0": _w = p.slice(8), _: _w } } : { data: $0, params: {} });
      }
    }
    return r2.reverse();
  };
})();
const _lazy_1c88238747df8c87 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_1c88238747df8c87 };
  return ((_m, p) => {
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
    const w = p.slice(1);
    return { data, params: w ? { "0": w, _: w } : {} };
  });
})();
const globalMiddleware = [
  toEventHandler(static_default)
].filter(Boolean);
function createErrorHeaders(error, event, unhandled) {
  const headers2 = new Headers(unhandled ? {} : error.headers);
  const errHeaders = event.res?.errHeaders;
  if (errHeaders) for (const [name, value] of errHeaders) if (name === "set-cookie") headers2.append(name, value);
  else headers2.set(name, value);
  return headers2;
}
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
      status: 302,
      headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
    };
  }
  const headers2 = createErrorHeaders(error, event, unhandled);
  headers2.set("content-type", "application/json; charset=utf-8");
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...unhandled ? {
        status,
        unhandled: true
      } : typeof error.toJSON === "function" ? error.toJSON() : {
        status,
        statusText,
        message: error.message
      }
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({ error, context: errorCtx });
      }
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return errorHandler(error, event);
    }
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => {
    event.context.routeRules = getRouteRules(event.req.method, event.url.pathname).routeRules;
    if (event.req.method === "HEAD") {
      const route = findRoute("HEAD", event.url.pathname);
      return route?.data.method ? route : findRoute("GET", event.url.pathname);
    }
    return findRoute(event.req.method, event.url.pathname);
  };
  h3App["~middleware"].push(createRouteRulesMiddleware());
  h3App["~middleware"].push(...globalMiddleware);
  h3App["~middleware"].push(createCacheRuleMiddleware());
  return h3App;
}
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) return instance;
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function useNitroHooks() {
  const nitroApp2 = useNitroApp();
  const hooks = nitroApp2.hooks;
  if (hooks) return hooks;
  return nitroApp2.hooks = new t$1();
}
function getRouteRules(method, pathname) {
  return matchRouteRules(method, pathname);
}
function createRouteRulesMiddleware() {
  const middleware = (event, next) => {
    const { rules, cache } = resolveRouteRuleChains(event.req.method, event.url.pathname);
    if (cache) event[kCacheRule] = cache;
    return rules ? rules(event, next) : next();
  };
  return markUntraced(middleware);
}
function createCacheRuleMiddleware() {
  const middleware = (event, next) => {
    const cache = event[kCacheRule];
    return cache ? cache(event, next) : next();
  };
  return markUntraced(middleware);
}
let _matchRouteRules;
function matchRouteRules(method, pathname) {
  return (_matchRouteRules ??= memoizeRouteRulesMatcher(createMatcherFromFind(findRouteRules)))(method, pathname);
}
const kCacheRule = /* @__PURE__ */ Symbol("nitro.cacheRule");
const _routeRuleChains = /* @__PURE__ */ new WeakMap();
function resolveRouteRuleChains(method, pathname) {
  const { matchedRules, routeRuleMiddleware } = matchRouteRules(method, pathname);
  if (routeRuleMiddleware.length === 0) return {};
  let chains = _routeRuleChains.get(routeRuleMiddleware);
  if (!chains) {
    const hasCache = !!matchedRules.cache?.handler;
    const rules = hasCache ? routeRuleMiddleware.slice(0, -1) : routeRuleMiddleware;
    chains = {
      rules: rules.length > 0 ? composeMiddleware(rules) : void 0,
      cache: hasCache ? routeRuleMiddleware.at(-1) : void 0
    };
    _routeRuleChains.set(routeRuleMiddleware, chains);
  }
  return chains;
}
function markUntraced(middleware) {
  middleware.__traced__ = true;
  return middleware;
}
function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
  process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
  process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const serverEntryOptions = {};
const tracingSrvxPlugins = [];
function resolveServeOptions(opts) {
  const { port, hostname, tls, ...entryOptions } = serverEntryOptions;
  const env = globalThis.process?.env || {};
  const _parsedPort = Number.parseInt(env.NITRO_PORT ?? env.PORT ?? "");
  const cert = env.NITRO_SSL_CERT;
  const key = env.NITRO_SSL_KEY;
  const socketPath = env.NITRO_UNIX_SOCKET;
  const resolved = {
    ...entryOptions,
    port: Number.isNaN(_parsedPort) ? port ?? 3e3 : _parsedPort,
    hostname: env.NITRO_HOST || env.HOST || hostname,
    tls: cert && key ? {
      cert,
      key
    } : tls,
    ...opts,
    plugins: [...tracingSrvxPlugins, ...opts.plugins || []]
  };
  for (const runtime of [
    "node",
    "bun",
    "deno"
  ]) if (entryOptions[runtime] && opts[runtime]) resolved[runtime] = {
    ...entryOptions[runtime],
    ...opts[runtime]
  };
  if (socketPath) {
    resolved.node = {
      ...resolved.node,
      path: socketPath
    };
    resolved.bun = {
      ...resolved.bun,
      unix: socketPath
    };
    resolved.deno = {
      ...resolved.deno,
      path: socketPath
    };
  }
  return resolved;
}
function setupCloseHooks(server2) {
  const closeServer = server2.close.bind(server2);
  let closeHooks;
  server2.close = (closeActiveConnections) => closeServer(closeActiveConnections).finally(() => closeHooks ??= callCloseHooks());
}
async function callCloseHooks() {
  try {
    await useNitroHooks().callHook("close");
  } catch (error) {
    console.error("[nitro] Error while calling `close` hooks:", error);
  }
}
const nitroApp = useNitroApp();
const server = serve(resolveServeOptions({ fetch: nitroApp.fetch }));
server.ready().catch((error) => {
  console.error("[nitro] Failed to start server:", error);
  process.exit(1);
});
setupCloseHooks(server);
trapUnhandledErrors();
var node_server_default = {};
export {
  node_server_default as default
};
