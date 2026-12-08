import { H as HTTPError, f as toRequest } from "../_libs/h3.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
function lazyService(name, loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => {
          const m = typeof _mod.default?.fetch === "function" ? _mod.default : _mod;
          if (typeof m.fetch !== "function") {
            throw new TypeError(`[nitro] Service "${name}" entry does not export a \`fetch\` handler.`);
          }
          return mod = m;
        }).catch((error) => {
          promise = void 0;
          throw error;
        });
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService("ssr", () => import("../_ssr/server.mjs"))
};
function fetchService(name, input, init) {
  const service = services[name];
  if (!service) throw HTTPError.status(404);
  return Promise.resolve(service.fetch(toRequest(input, init)));
}
function ssrRenderer(event) {
  return fetchService("ssr", event.req);
}
export {
  ssrRenderer as default
};
