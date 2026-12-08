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
  "/assets/BarChart-DhK-cBZg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"325c-OnqPFSgC7aNWYkK4kcc/JsCulbw"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 12892,
    "path": "../public/assets/BarChart-DhK-cBZg.js"
  },
  "/assets/_protected-D8nijTQ2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5d8e-qFuUR+YrvwVWffNe+HVkYG8KoV4"',
    "mtime": "2026-12-08T18:39:08.185Z",
    "size": 23950,
    "path": "../public/assets/_protected-D8nijTQ2.js"
  },
  "/assets/auth-CaRyN8Ad.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"95-iTwwqikC4IZ7ce+8hDyer10yV50"',
    "mtime": "2026-12-08T18:39:08.185Z",
    "size": 149,
    "path": "../public/assets/auth-CaRyN8Ad.js"
  },
  "/assets/card-2ntU7ehk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"45b-Zk9sr2X101ZmMwoR45OV05sCs+k"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 1115,
    "path": "../public/assets/card-2ntU7ehk.js"
  },
  "/assets/chart-CoUThfYO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6495f-kDXzV3Tp7DWzUNAiIkFt5G8F6qo"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 411999,
    "path": "../public/assets/chart-CoUThfYO.js"
  },
  "/assets/checkbox-CsfDb1le.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"101f-jGdaUox3wmm04Vz+f0k4CHD3o9k"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 4127,
    "path": "../public/assets/checkbox-CsfDb1le.js"
  },
  "/assets/client-CFK4JxPX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"61f9-rhxO0lUw9S+vDFmeEN3Suc6Nflc"',
    "mtime": "2026-12-08T18:39:08.187Z",
    "size": 25081,
    "path": "../public/assets/client-CFK4JxPX.js"
  },
  "/assets/confirm-email-BH0IXqA2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-DOMSbcXsfKwIrV89GVW3e+Mf9+A"',
    "mtime": "2026-12-08T18:39:08.189Z",
    "size": 75,
    "path": "../public/assets/confirm-email-BH0IXqA2.js"
  },
  "/assets/dashboard-DWjK-27K.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"137f-Q6pUq1Mgh1oaFB17z+hq/aTrIRo"',
    "mtime": "2026-12-08T18:39:08.186Z",
    "size": 4991,
    "path": "../public/assets/dashboard-DWjK-27K.js"
  },
  "/assets/dumbbell-wx1JDEm9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"231-B6P3BKs8AnU7CVX7WP5f9bXcbcQ"',
    "mtime": "2026-12-08T18:39:08.185Z",
    "size": 561,
    "path": "../public/assets/dumbbell-wx1JDEm9.js"
  },
  "/assets/exercise-CvjQUdxO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cd85-PXmcpJ+93hQRBUSH/TrzwAw9nJA"',
    "mtime": "2026-12-08T18:39:08.186Z",
    "size": 52613,
    "path": "../public/assets/exercise-CvjQUdxO.js"
  },
  "/assets/flame-DH3u2x4T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c8-TsKn38aJLyyx18gfb7RJLiJcmnw"',
    "mtime": "2026-12-08T18:39:08.187Z",
    "size": 200,
    "path": "../public/assets/flame-DH3u2x4T.js"
  },
  "/assets/globals-CSPOQjcB.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1ca3d-72GxGuLkZykiQEoImZLDNMs0yFM"',
    "mtime": "2026-12-08T18:39:08.184Z",
    "size": 117309,
    "path": "../public/assets/globals-CSPOQjcB.css"
  },
  "/assets/habits-DnIoFhz8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e68b-HhYxpFf2tOjvgw96j2TOQjQ3hA4"',
    "mtime": "2026-12-08T18:39:08.186Z",
    "size": 59019,
    "path": "../public/assets/habits-DnIoFhz8.js"
  },
  "/assets/index-CTOtisCE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"85ee1-IsYxZP+YIALr2It6pqmaUp6ffSk"',
    "mtime": "2026-12-08T18:39:08.190Z",
    "size": 548577,
    "path": "../public/assets/index-CTOtisCE.js"
  },
  "/assets/index-C_IXUgDh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f0-+aux2qCI8f8/STNU+MBkooWYu+c"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 496,
    "path": "../public/assets/index-C_IXUgDh.js"
  },
  "/assets/index-WnzM1lCH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cd4f-ZOd/yoE7Kh3WMrwc+fiEH/MDaaA"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 52559,
    "path": "../public/assets/index-WnzM1lCH.js"
  },
  "/assets/index-mxHJi86j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1420-vwDJn2DlnGdaiR89A8vYcyiVdjQ"',
    "mtime": "2026-12-08T18:39:08.188Z",
    "size": 5152,
    "path": "../public/assets/index-mxHJi86j.js"
  },
  "/assets/lexend-latin-400-normal-CHypAkT3.woff": {
    "type": "font/woff",
    "etag": '"47a0-aL+TUz4LIa/jVGWJDSNdOPa8DaQ"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 18336,
    "path": "../public/assets/lexend-latin-400-normal-CHypAkT3.woff"
  },
  "/assets/lexend-latin-400-normal-CwRJVcUA.woff2": {
    "type": "font/woff2",
    "etag": '"388c-Caxiq7UNRXnSlcux7f9zM5atXRI"',
    "mtime": "2026-12-08T18:39:08.175Z",
    "size": 14476,
    "path": "../public/assets/lexend-latin-400-normal-CwRJVcUA.woff2"
  },
  "/assets/lexend-latin-500-normal-D9x1QWTH.woff": {
    "type": "font/woff",
    "etag": '"4904-LeYi50lZNRINcJDgwSCxGzPNAhk"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 18692,
    "path": "../public/assets/lexend-latin-500-normal-D9x1QWTH.woff"
  },
  "/assets/lexend-latin-500-normal-Dl-X5nog.woff2": {
    "type": "font/woff2",
    "etag": '"3a10-jvSrEds7FSQ/JlNxGfOgdA5WNEs"',
    "mtime": "2026-12-08T18:39:08.180Z",
    "size": 14864,
    "path": "../public/assets/lexend-latin-500-normal-Dl-X5nog.woff2"
  },
  "/assets/lexend-latin-600-normal-DSBzZxpA.woff": {
    "type": "font/woff",
    "etag": '"48dc-7UYUllaWJ6Afoa/wGhY+9uGBQck"',
    "mtime": "2026-12-08T18:39:08.183Z",
    "size": 18652,
    "path": "../public/assets/lexend-latin-600-normal-DSBzZxpA.woff"
  },
  "/assets/lexend-latin-600-normal-DdvlkEkX.woff2": {
    "type": "font/woff2",
    "etag": '"3a08-uQvTblBXzaqfQDJ5OdwluZQ1mio"',
    "mtime": "2026-12-08T18:39:08.180Z",
    "size": 14856,
    "path": "../public/assets/lexend-latin-600-normal-DdvlkEkX.woff2"
  },
  "/assets/lexend-latin-700-normal-DVyJlN8t.woff": {
    "type": "font/woff",
    "etag": '"4894-ii+he3D88KW8FhGUsCoo/uq+LUQ"',
    "mtime": "2026-12-08T18:39:08.183Z",
    "size": 18580,
    "path": "../public/assets/lexend-latin-700-normal-DVyJlN8t.woff"
  },
  "/assets/lexend-latin-700-normal-DqO8md6r.woff2": {
    "type": "font/woff2",
    "etag": '"39d8-hyZUz+zZUMNIO+71dBENUPpQjhI"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 14808,
    "path": "../public/assets/lexend-latin-700-normal-DqO8md6r.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2": {
    "type": "font/woff2",
    "etag": '"3358-4sU5V8exkeXQLgDRg3E0gMzQ/Gw"',
    "mtime": "2026-12-08T18:39:08.176Z",
    "size": 13144,
    "path": "../public/assets/lexend-latin-ext-400-normal-D38JI5AK.woff2"
  },
  "/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff": {
    "type": "font/woff",
    "etag": '"4748-VP3pij7gWAeDTtquvrL0lVOac0w"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 18248,
    "path": "../public/assets/lexend-latin-ext-400-normal-D9P7pMo-.woff"
  },
  "/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2": {
    "type": "font/woff2",
    "etag": '"35c0-8r4O7bCInLHrfNakdLIVem5UG/M"',
    "mtime": "2026-12-08T18:39:08.178Z",
    "size": 13760,
    "path": "../public/assets/lexend-latin-ext-500-normal-Bo17xs96.woff2"
  },
  "/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff": {
    "type": "font/woff",
    "etag": '"4908-V8FCsZpFoyHxcjX3ljfo4lk14Vs"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 18696,
    "path": "../public/assets/lexend-latin-ext-500-normal-DbCmXT_D.woff"
  },
  "/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff": {
    "type": "font/woff",
    "etag": '"4900-8tND/4IvXzCQ/cEjrxh+1ielczo"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 18688,
    "path": "../public/assets/lexend-latin-ext-600-normal-BXtyp5LP.woff"
  },
  "/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2": {
    "type": "font/woff2",
    "etag": '"3570-AzY88hrjBVMyJrnlmgTVjwlMyZA"',
    "mtime": "2026-12-08T18:39:08.180Z",
    "size": 13680,
    "path": "../public/assets/lexend-latin-ext-600-normal-hDcqLAH9.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2": {
    "type": "font/woff2",
    "etag": '"358c-GwjJR4XZjPU+POZzH3YhZEapeY0"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 13708,
    "path": "../public/assets/lexend-latin-ext-700-normal-CcWyeg4T.woff2"
  },
  "/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff": {
    "type": "font/woff",
    "etag": '"48d8-otN3PVoI0yafJM5jCvzsI+fP52g"',
    "mtime": "2026-12-08T18:39:08.183Z",
    "size": 18648,
    "path": "../public/assets/lexend-latin-ext-700-normal-iR1cPiNX.woff"
  },
  "/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2": {
    "type": "font/woff2",
    "etag": '"1440-QCExfm4zDmRHpuMFztYmIbqqZfE"',
    "mtime": "2026-12-08T18:39:08.174Z",
    "size": 5184,
    "path": "../public/assets/lexend-vietnamese-400-normal-DoLa7jNB.woff2"
  },
  "/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff": {
    "type": "font/woff",
    "etag": '"1b5c-OgJo1n3jO6zePPBgPi22gYiwhNk"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 7004,
    "path": "../public/assets/lexend-vietnamese-400-normal-mPlHoWg5.woff"
  },
  "/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2": {
    "type": "font/woff2",
    "etag": '"15a4-2AMmyYgvTYEpxiSGcEX9p+I5IkY"',
    "mtime": "2026-12-08T18:39:08.178Z",
    "size": 5540,
    "path": "../public/assets/lexend-vietnamese-500-normal-Bos7Oy9U.woff2"
  },
  "/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff": {
    "type": "font/woff",
    "etag": '"1cc0-tBOC8NEjWRB7MSkzst7wVXYzrNE"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 7360,
    "path": "../public/assets/lexend-vietnamese-500-normal-EFAPmUTE.woff"
  },
  "/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff": {
    "type": "font/woff",
    "etag": '"1cc8-EV46nkysXZRmuT3AsuwJwxkHObY"',
    "mtime": "2026-12-08T18:39:08.181Z",
    "size": 7368,
    "path": "../public/assets/lexend-vietnamese-600-normal-BxEVPgxw.woff"
  },
  "/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2": {
    "type": "font/woff2",
    "etag": '"15c8-7Q95GVx7Ny9kkuDT3Y7OvZ+NEVQ"',
    "mtime": "2026-12-08T18:39:08.180Z",
    "size": 5576,
    "path": "../public/assets/lexend-vietnamese-600-normal-Cr1ePs6O.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2": {
    "type": "font/woff2",
    "etag": '"15d8-XDAY8q3papUU4IDKt76TToKopVE"',
    "mtime": "2026-12-08T18:39:08.180Z",
    "size": 5592,
    "path": "../public/assets/lexend-vietnamese-700-normal-BrGlFDtO.woff2"
  },
  "/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff": {
    "type": "font/woff",
    "etag": '"1cd0-ohkDVxYONaixCVvjrewTq5Q1Sb0"',
    "mtime": "2026-12-08T18:39:08.183Z",
    "size": 7376,
    "path": "../public/assets/lexend-vietnamese-700-normal-NEp7hM5T.woff"
  },
  "/assets/login-DPs1c9iy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-DOMSbcXsfKwIrV89GVW3e+Mf9+A"',
    "mtime": "2026-12-08T18:39:08.189Z",
    "size": 75,
    "path": "../public/assets/login-DPs1c9iy.js"
  },
  "/assets/profile-C5bcJKlr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"969-bwN5syyOsk81B7bT7iGCDlWkbb4"',
    "mtime": "2026-12-08T18:39:08.187Z",
    "size": 2409,
    "path": "../public/assets/profile-C5bcJKlr.js"
  },
  "/assets/reset-password-CZif5srQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-DOMSbcXsfKwIrV89GVW3e+Mf9+A"',
    "mtime": "2026-12-08T18:39:08.189Z",
    "size": 75,
    "path": "../public/assets/reset-password-CZif5srQ.js"
  },
  "/assets/routes-CDh2oihj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e8e-sKMTRU0/vEiGOrUMXf3Qv7F9Csk"',
    "mtime": "2026-12-08T18:39:08.185Z",
    "size": 3726,
    "path": "../public/assets/routes-CDh2oihj.js"
  },
  "/assets/separator-jVMTmE3t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3c1-JJT7N8KWh20Pjpi1+FG725nHTNI"',
    "mtime": "2026-12-08T18:39:08.187Z",
    "size": 961,
    "path": "../public/assets/separator-jVMTmE3t.js"
  },
  "/assets/signup-D0rBWiki.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-DOMSbcXsfKwIrV89GVW3e+Mf9+A"',
    "mtime": "2026-12-08T18:39:08.189Z",
    "size": 75,
    "path": "../public/assets/signup-D0rBWiki.js"
  },
  "/assets/tabs-DUfmojJS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20ce-IoLWnSfk9JfDXJTgL71tkTjBSps"',
    "mtime": "2026-12-08T18:39:08.186Z",
    "size": 8398,
    "path": "../public/assets/tabs-DUfmojJS.js"
  },
  "/assets/todos-DKn_z4wX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2a7a7-PPL6NA0QF7xTxTOKYCJsy/22x5A"',
    "mtime": "2026-12-08T18:39:08.187Z",
    "size": 173991,
    "path": "../public/assets/todos-DKn_z4wX.js"
  },
  "/assets/update-password-DbJnVg3P.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-DOMSbcXsfKwIrV89GVW3e+Mf9+A"',
    "mtime": "2026-12-08T18:39:08.189Z",
    "size": 75,
    "path": "../public/assets/update-password-DbJnVg3P.js"
  },
  "/assets/x-CGUhmlJE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9b-BneR4OhxyNnBdu08zaFJRJ9AIYg"',
    "mtime": "2026-12-08T18:39:08.186Z",
    "size": 155,
    "path": "../public/assets/x-CGUhmlJE.js"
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
