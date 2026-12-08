import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { Route as Route$c, ModeToggle, Button, cn, Spinner } from "./router-2Dz9K0ay.mjs";
import { a as authClient } from "./client-ByzgjT5A.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import "../_libs/next-themes.mjs";
import "./server.mjs";
import "./index-J3cvq1eR.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { F as Flame, D as Dumbbell } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/date-fns.mjs";
import "node:async_hooks";
import "../_libs/zod.mjs";
import "../_libs/rou3.mjs";
import "../_libs/better-fetch__fetch.mjs";
import "../_libs/jose.mjs";
import "../_libs/noble__ciphers.mjs";
import "../_libs/noble__hashes.mjs";
import "../_libs/kysely.mjs";
import "../_libs/defu.mjs";
import "../_libs/better-auth__telemetry.mjs";
import "../_libs/drizzle-orm.mjs";
import "../_libs/postgres.mjs";
import "os";
import "fs";
import "net";
import "tls";
import "perf_hooks";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/nanostores.mjs";
function GoogleAuth() {
  const [googleSignInLoading, setGoogleSignInLoading] = reactExports.useState(false);
  const handleGoogleLogin = async () => {
    try {
      setGoogleSignInLoading(true);
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
        errorCallbackURL: "/auth/login"
      }, {
        onSuccess: () => {
        },
        onError: (error) => {
          console.error(error);
          toast.error(error.error.message);
        }
      });
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setGoogleSignInLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      type: "button",
      className: "cursor-pointer",
      disabled: googleSignInLoading,
      onClick: handleGoogleLogin,
      children: googleSignInLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mx-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
            fill: "currentColor"
          }
        ) }),
        "Login with Google"
      ] })
    }
  );
}
function TodoIcon({ size = 24, className = "" }) {
  const DURATION = 0.6;
  const STAGGER = 0.4;
  const TOTAL_CYCLE = 4.5;
  const itemVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: (i) => {
      const start = i * STAGGER / TOTAL_CYCLE;
      const end = (i * STAGGER + DURATION) / TOTAL_CYCLE;
      return {
        pathLength: [0, 0, 1, 1, 0],
        opacity: [0, 0, 1, 1, 0],
        transition: {
          duration: TOTAL_CYCLE,
          times: [0, start, end, 0.9, 1],
          // Appear at start, hold until 90%, vanish by 100%
          ease: "easeInOut",
          repeat: Infinity
        }
      };
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.svg,
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      initial: "initial",
      animate: "animate",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M3.5 5.5l1.5 1.5l2.5 -2.5",
            variants: itemVariants,
            custom: 0
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M11 6l9 0",
            variants: itemVariants,
            custom: 1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M3.5 11.5l1.5 1.5l2.5 -2.5",
            variants: itemVariants,
            custom: 2
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M11 12l9 0",
            variants: itemVariants,
            custom: 3
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M3.5 17.5l1.5 1.5l2.5 -2.5",
            variants: itemVariants,
            custom: 4
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M11 18l9 0",
            variants: itemVariants,
            custom: 5
          }
        )
      ]
    }
  );
}
function HomePage() {
  const {
    isLoggedIn
  } = Route$c.useLoaderData();
  const features = [{
    title: "Todos",
    desc: "Clean, minimal task management.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TodoIcon, { size: 18 }),
    color: "text-primary"
  }, {
    title: "Habits",
    desc: "Build streaks and stay consistent.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 18 }),
    color: "text-orange-500"
  }, {
    title: "Exercise",
    desc: "Log workouts and track progress.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { size: 18 }),
    color: "text-blue-500"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModeToggle, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl w-full space-y-12 text-center z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-6xl font-bold tracking-tight text-foreground", children: "Upcurve" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed", children: "Personal growth and productivity, unified. Habit tracking, tasks, and fitness in one minimal interface." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center gap-6", children: isLoggedIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", className: "cursor-pointer", children: "Dashboard" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleAuth, {}) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-4", children: features.map((feature, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group flex flex-col items-center text-center p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(feature.color), children: feature.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-sm text-foreground mb-1", children: feature.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-relaxed px-2", children: feature.desc })
      ] }, index)) })
    ] })
  ] });
}
export {
  HomePage as component
};
