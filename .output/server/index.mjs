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
  "/assets/BarChart-BJXVdT0d.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"12f-COzjyy7x/GcPSfzHLlWCE3EX9bQ"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 303,
    "path": "../public/assets/BarChart-BJXVdT0d.js"
  },
  "/assets/_protected-DudoV-60.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"39a3-dX9AgIdYCdVsevCwGbbWXbSULpA"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 14755,
    "path": "../public/assets/_protected-DudoV-60.js"
  },
  "/assets/auth-CHxmOYvZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"95-LDnvuPj0Q8q32FhXrcn984CCuJE"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 149,
    "path": "../public/assets/auth-CHxmOYvZ.js"
  },
  "/assets/card-CHWGdIGg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"45b-gNXPw8zx2GP7/egw3/t63fjO+GM"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 1115,
    "path": "../public/assets/card-CHWGdIGg.js"
  },
  "/assets/chart-column-Ci8kSbpi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"fc-RLLafv0eGREZS6UL8K1l2zPklU0"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 252,
    "path": "../public/assets/chart-column-Ci8kSbpi.js"
  },
  "/assets/checkbox-7XyhMdDE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1020-0+Tiyj0Kn3HTNp05YQ6RArCXu+U"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 4128,
    "path": "../public/assets/checkbox-7XyhMdDE.js"
  },
  "/assets/circle-check-BFL5H11p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"b3-Eynp5DqtHizFNqENITbeJE6O2xk"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 179,
    "path": "../public/assets/circle-check-BFL5H11p.js"
  },
  "/assets/client-B4NPkoyQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"61f9-vCqyqSJkAtYG4ynivr/pppK62Q8"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 25081,
    "path": "../public/assets/client-B4NPkoyQ.js"
  },
  "/assets/confirm-email-CxcFLfw6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-VPhtDO7h0r51+za21El2bte8le0"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 75,
    "path": "../public/assets/confirm-email-CxcFLfw6.js"
  },
  "/assets/dashboard-DpYUk6Jl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2c51-pVDvg9H+KunktgFgW4dhalMPKYg"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 11345,
    "path": "../public/assets/dashboard-DpYUk6Jl.js"
  },
  "/assets/drawer-Cs5Xfuik.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6f5c9-M0I4NW7vxnG18S6uDWWD/pDr9nk"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 456137,
    "path": "../public/assets/drawer-Cs5Xfuik.js"
  },
  "/assets/dumbbell-Uvq_VfMu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"231-HhfekX4HC3KaUncztf9rZTsRKLw"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 561,
    "path": "../public/assets/dumbbell-Uvq_VfMu.js"
  },
  "/assets/eachDayOfInterval-BdfRrnDA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"164-6XxdW8K1mNpefpT3HfxQIXLiLUE"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 356,
    "path": "../public/assets/eachDayOfInterval-BdfRrnDA.js"
  },
  "/assets/exercise-v9nCYmHs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cc9a-LR53/7CcHSUDkG0b4RUQSfKe3OE"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 52378,
    "path": "../public/assets/exercise-v9nCYmHs.js"
  },
  "/assets/flame-BzAQvELn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c8-vwVkI0UejvC2h2gtq1qFo2mPFVk"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 200,
    "path": "../public/assets/flame-BzAQvELn.js"
  },
  "/assets/globals-BbPEHOqh.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1cc4b-Z2iVKJYVaDKOyvqddC2OtktGdfg"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 117835,
    "path": "../public/assets/globals-BbPEHOqh.css"
  },
  "/assets/habits-ChEpAZGT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e9d2-GiJUyLR0Kfy1oK0EDAAD52gYcZs"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 59858,
    "path": "../public/assets/habits-ChEpAZGT.js"
  },
  "/assets/index-BA33f1-1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f0-iBpnk6dVX2XbE5nv5+Lj1aSIU5s"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 496,
    "path": "../public/assets/index-BA33f1-1.js"
  },
  "/assets/index-BibrFvue.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5473-mkjT2+u+NMID23vDAX69jeaEwtY"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 21619,
    "path": "../public/assets/index-BibrFvue.js"
  },
  "/assets/index-CVN2trgk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8cd2-2jJHoprp0r8WUuU21pT95hfCMNo"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 36050,
    "path": "../public/assets/index-CVN2trgk.js"
  },
  "/assets/index-l8fRs7cq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"85fe7-fKNB8gwH5m7SjVrhFjJ65KPc1IQ"',
    "mtime": "2026-12-08T18:54:26.605Z",
    "size": 548839,
    "path": "../public/assets/index-l8fRs7cq.js"
  },
  "/assets/isSameDay-_Z93pG_t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"7c-FvVhCfvL1+QDJXnBu2Vw+ZC3v/c"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 124,
    "path": "../public/assets/isSameDay-_Z93pG_t.js"
  },
  "/assets/lexend-latin-400-normal-CHypAkT3.woff": {
    "type": "font/woff",
    "etag": '"47a0-aL+TUz4LIa/jVGWJDSNdOPa8DaQ"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18336,
    "path": "../public/assets/lexend-latin-400-normal-CHypAkT3.woff"
  },
  "/assets/lexend-latin-400-normal-CwRJVcUA.woff2": {
    "type": "font/woff2",
    "etag": '"388c-Caxiq7UNRXnSlcux7f9zM5atXRI"',
    "mtime": "2026-12-08T18:54:26.597Z",
    "size": 14476,
    "path": "../public/assets/lexend-latin-400-normal-CwRJVcUA.woff2"
  },
  "/assets/lexend-latin-500-normal-D9x1QWTH.woff": {
    "type": "font/woff",
    "etag": '"4904-LeYi50lZNRINcJDgwSCxGzPNAhk"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18692,
    "path": "../public/assets/lexend-latin-500-normal-D9x1QWTH.woff"
  },
  "/assets/lexend-latin-500-normal-Dl-X5nog.woff2": {
    "type": "font/woff2",
    "etag": '"3a10-jvSrEds7FSQ/JlNxGfOgdA5WNEs"',
    "mtime": "2026-12-08T18:54:26.597Z",
    "size": 14864,
    "path": "../public/assets/lexend-latin-500-normal-Dl-X5nog.woff2"
  },
  "/assets/lexend-latin-600-normal-DSBzZxpA.woff": {
    "type": "font/woff",
    "etag": '"48dc-7UYUllaWJ6Afoa/wGhY+9uGBQck"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18652,
    "path": "../public/assets/lexend-latin-600-normal-DSBzZxpA.woff"
  },
  "/assets/lexend-latin-600-normal-DdvlkEkX.woff2": {
    "type": "font/woff2",
    "etag": '"3a08-uQvTblBXzaqfQDJ5OdwluZQ1mio"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 14856,
    "path": "../public/assets/lexend-latin-600-normal-DdvlkEkX.woff2"
  },
  "/assets/lexend-latin-700-normal-DVyJlN8t.woff": {
    "type": "font/woff",
    "etag": '"4894-ii+he3D88KW8FhGUsCoo/uq+LUQ"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 18580,
    "path": "../public/assets/lexend-latin-700-normal-DVyJlN8t.woff"
  },
  "/assets/lexend-latin-700-normal-DqO8md6r.woff2": {
    "type": "font/woff2",
    "etag": '"39d8-hyZUz+zZUMNIO+71dBENUPpQjhI"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 14808,
    "path": "../public/assets/lexend-latin-700-normal-DqO8md6r.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2": {
    "type": "font/woff2",
    "etag": '"3358-4sU5V8exkeXQLgDRg3E0gMzQ/Gw"',
    "mtime": "2026-12-08T18:54:26.594Z",
    "size": 13144,
    "path": "../public/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff": {
    "type": "font/woff",
    "etag": '"4748-VP3pij7gWAeDTtquvrL0lVOac0w"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 18248,
    "path": "../public/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff"
  },
  "/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2": {
    "type": "font/woff2",
    "etag": '"35c0-8r4O7bCInLHrfNakdLIVem5UG/M"',
    "mtime": "2026-12-08T18:54:26.594Z",
    "size": 13760,
    "path": "../public/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2"
  },
  "/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff": {
    "type": "font/woff",
    "etag": '"4908-V8FCsZpFoyHxcjX3ljfo4lk14Vs"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18696,
    "path": "../public/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff"
  },
  "/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff": {
    "type": "font/woff",
    "etag": '"4900-8tND/4IvXzCQ/cEjrxh+1ielczo"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18688,
    "path": "../public/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff"
  },
  "/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2": {
    "type": "font/woff2",
    "etag": '"3570-AzY88hrjBVMyJrnlmgTVjwlMyZA"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 13680,
    "path": "../public/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2": {
    "type": "font/woff2",
    "etag": '"358c-GwjJR4XZjPU+POZzH3YhZEapeY0"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 13708,
    "path": "../public/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff": {
    "type": "font/woff",
    "etag": '"48d8-otN3PVoI0yafJM5jCvzsI+fP52g"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 18648,
    "path": "../public/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff"
  },
  "/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2": {
    "type": "font/woff2",
    "etag": '"1440-QCExfm4zDmRHpuMFztYmIbqqZfE"',
    "mtime": "2026-12-08T18:54:26.593Z",
    "size": 5184,
    "path": "../public/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2"
  },
  "/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff": {
    "type": "font/woff",
    "etag": '"1b5c-OgJo1n3jO6zePPBgPi22gYiwhNk"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 7004,
    "path": "../public/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff"
  },
  "/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2": {
    "type": "font/woff2",
    "etag": '"15a4-2AMmyYgvTYEpxiSGcEX9p+I5IkY"',
    "mtime": "2026-12-08T18:54:26.597Z",
    "size": 5540,
    "path": "../public/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2"
  },
  "/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff": {
    "type": "font/woff",
    "etag": '"1cc0-tBOC8NEjWRB7MSkzst7wVXYzrNE"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 7360,
    "path": "../public/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff"
  },
  "/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff": {
    "type": "font/woff",
    "etag": '"1cc8-EV46nkysXZRmuT3AsuwJwxkHObY"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 7368,
    "path": "../public/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff"
  },
  "/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2": {
    "type": "font/woff2",
    "etag": '"15c8-7Q95GVx7Ny9kkuDT3Y7OvZ+NEVQ"',
    "mtime": "2026-12-08T18:54:26.597Z",
    "size": 5576,
    "path": "../public/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2": {
    "type": "font/woff2",
    "etag": '"15d8-XDAY8q3papUU4IDKt76TToKopVE"',
    "mtime": "2026-12-08T18:54:26.598Z",
    "size": 5592,
    "path": "../public/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff": {
    "type": "font/woff",
    "etag": '"1cd0-ohkDVxYONaixCVvjrewTq5Q1Sb0"',
    "mtime": "2026-12-08T18:54:26.599Z",
    "size": 7376,
    "path": "../public/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff"
  },
  "/assets/login-DmMcgXDj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-VPhtDO7h0r51+za21El2bte8le0"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 75,
    "path": "../public/assets/login-DmMcgXDj.js"
  },
  "/assets/profile-Dsma8tvq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"969-+1b8uP8ZOW4ghIPjA8djntmQIrY"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 2409,
    "path": "../public/assets/profile-Dsma8tvq.js"
  },
  "/assets/reset-password-BX2oQQ9a.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-VPhtDO7h0r51+za21El2bte8le0"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 75,
    "path": "../public/assets/reset-password-BX2oQQ9a.js"
  },
  "/assets/routes-B3-KEEsV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e8e-U75Hk9Qs6B5skPUnur6J47Yp85I"',
    "mtime": "2026-12-08T18:54:26.600Z",
    "size": 3726,
    "path": "../public/assets/routes-B3-KEEsV.js"
  },
  "/assets/separator-CZcSS-ui.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3c1-Le+UPjpTT+HqDBPAW510hpruFaw"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 961,
    "path": "../public/assets/separator-CZcSS-ui.js"
  },
  "/assets/signup-Cu_pg8um.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-VPhtDO7h0r51+za21El2bte8le0"',
    "mtime": "2026-12-08T18:54:26.604Z",
    "size": 75,
    "path": "../public/assets/signup-Cu_pg8um.js"
  },
  "/assets/subDays-DT4Y99zv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c0-+e1l5FB6WjLPi41hFYPeTYb3NsE"',
    "mtime": "2026-12-08T18:54:26.603Z",
    "size": 192,
    "path": "../public/assets/subDays-DT4Y99zv.js"
  },
  "/assets/todos-DIIsv37j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"22acd-kYeViqloGY1PmjnsxEocI24Neus"',
    "mtime": "2026-12-08T18:54:26.602Z",
    "size": 142029,
    "path": "../public/assets/todos-DIIsv37j.js"
  },
  "/assets/tooltip-dD4QzmoK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"24a2-N5pKnFsobDH3frN9ElnY/6l+1Bo"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 9378,
    "path": "../public/assets/tooltip-dD4QzmoK.js"
  },
  "/assets/update-password-Cfxnttf5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-VPhtDO7h0r51+za21El2bte8le0"',
    "mtime": "2026-12-08T18:54:26.605Z",
    "size": 75,
    "path": "../public/assets/update-password-Cfxnttf5.js"
  },
  "/assets/x-DPT8Jaq3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9b-RoSnxnZdf+/EwBsUctTwi2saZks"',
    "mtime": "2026-12-08T18:54:26.601Z",
    "size": 155,
    "path": "../public/assets/x-DPT8Jaq3.js"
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
