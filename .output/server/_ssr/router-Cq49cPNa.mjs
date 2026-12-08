import { c as createRouter, a as createRootRoute, b as createFileRoute, l as lazyRouteComponent, O as Outlet, H as HeadContent, S as Scripts, L as Link } from "../_libs/tanstack__react-router.mjs";
import { U as redirect } from "../_libs/tanstack__router-core.mjs";
import { a as React, r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster } from "../_libs/sonner.mjs";
import { J, z } from "../_libs/next-themes.mjs";
import { S as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { createServerFn, TSS_SERVER_FUNCTION, getServerFnById } from "./server.mjs";
import { c as auth } from "./index-J3cvq1eR.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { f as format } from "../_libs/date-fns.mjs";
import { W as WifiOff, M as Moon, S as Sun, L as LoaderCircle } from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "node:async_hooks";
import "../_libs/better-auth__utils.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/zod.mjs";
import "../_libs/better-call.mjs";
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
function ThemeProvider({
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(J, { ...props, children });
}
function NetworkStatus() {
  const [offline, setOffline] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    setOffline(!navigator.onLine);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: offline && /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "fixed inset-0 z-[9999] pointer-events-auto",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 bg-black/50 backdrop-blur-sm",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.3 }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "absolute bottom-0 left-0 w-full bg-destructive text-white py-2 text-center shadow-lg flex items-center justify-center gap-2",
            initial: { y: 60 },
            animate: { y: 0 },
            transition: { type: "spring", stiffness: 130, damping: 11 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { size: 20 }),
              "No Internet Connection"
            ]
          }
        )
      ]
    }
  ) });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive duration-300 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 hover:border-primary/20 dark:hover:border-accent-foreground/60",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-4 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
const BackgroundBeamsWithCollision = ({
  children,
  className
}) => {
  const containerRef = reactExports.useRef(null);
  const parentRef = reactExports.useRef(null);
  const beams = [
    {
      initialX: 10,
      translateX: 10,
      duration: 7,
      repeatDelay: 3,
      delay: 2
    },
    {
      initialX: 600,
      translateX: 600,
      duration: 3,
      repeatDelay: 3,
      delay: 4
    },
    {
      initialX: 100,
      translateX: 100,
      duration: 7,
      repeatDelay: 7,
      className: "h-6"
    },
    {
      initialX: 400,
      translateX: 400,
      duration: 5,
      repeatDelay: 14,
      delay: 4
    },
    {
      initialX: 800,
      translateX: 800,
      duration: 11,
      repeatDelay: 2,
      className: "h-20"
    },
    {
      initialX: 1e3,
      translateX: 1e3,
      duration: 4,
      repeatDelay: 2,
      className: "h-12"
    },
    {
      initialX: 1200,
      translateX: 1200,
      duration: 6,
      repeatDelay: 4,
      delay: 2,
      className: "h-6"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: parentRef,
      className: cn(
        "h-96 md:h-[40rem] bg-gradient-to-b from-white to-neutral-100 dark:from-neutral-950 dark:to-neutral-800 relative flex items-center w-full justify-center overflow-hidden",
        // h-screen if you want bigger
        className
      ),
      children: [
        beams.map((beam) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          CollisionMechanism,
          {
            beamOptions: beam,
            containerRef,
            parentRef
          },
          beam.initialX + "beam-idx"
        )),
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            className: "absolute bottom-0 bg-neutral-100 w-full inset-x-0 pointer-events-none",
            style: {
              boxShadow: "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
            }
          }
        )
      ]
    }
  );
};
const CollisionMechanism = React.forwardRef(({ parentRef, containerRef, beamOptions = {} }, ref) => {
  const beamRef = reactExports.useRef(null);
  const [collision, setCollision] = reactExports.useState({
    detected: false,
    coordinates: null
  });
  const [beamKey, setBeamKey] = reactExports.useState(0);
  const [cycleCollisionDetected, setCycleCollisionDetected] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const checkCollision = () => {
      if (beamRef.current && containerRef.current && parentRef.current && !cycleCollisionDetected) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();
        if (beamRect.bottom >= containerRect.top) {
          const relativeX = beamRect.left - parentRect.left + beamRect.width / 2;
          const relativeY = beamRect.bottom - parentRect.top;
          setCollision({
            detected: true,
            coordinates: {
              x: relativeX,
              y: relativeY
            }
          });
          setCycleCollisionDetected(true);
        }
      }
    };
    const animationInterval = setInterval(checkCollision, 50);
    return () => clearInterval(animationInterval);
  }, [cycleCollisionDetected, containerRef]);
  reactExports.useEffect(() => {
    if (collision.detected && collision.coordinates) {
      setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setCycleCollisionDetected(false);
      }, 2e3);
      setTimeout(() => {
        setBeamKey((prevKey) => prevKey + 1);
      }, 2e3);
    }
  }, [collision]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        ref: beamRef,
        animate: "animate",
        initial: {
          translateY: beamOptions.initialY || "-200px",
          translateX: beamOptions.initialX || "0px",
          rotate: beamOptions.rotate || 0
        },
        variants: {
          animate: {
            translateY: beamOptions.translateY || "1800px",
            translateX: beamOptions.translateX || "0px",
            rotate: beamOptions.rotate || 0
          }
        },
        transition: {
          duration: beamOptions.duration || 8,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          delay: beamOptions.delay || 0,
          repeatDelay: beamOptions.repeatDelay || 0
        },
        className: cn(
          "absolute left-0 top-20 m-auto h-14 w-px rounded-full bg-gradient-to-t from-primary via-orange-200 to-transparent",
          beamOptions.className
        )
      },
      beamKey
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: collision.detected && collision.coordinates && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Explosion,
      {
        className: "",
        style: {
          left: `${collision.coordinates.x}px`,
          top: `${collision.coordinates.y}px`,
          transform: "translate(-50%, -50%)"
        }
      },
      `${collision.coordinates.x}-${collision.coordinates.y}`
    ) })
  ] });
});
CollisionMechanism.displayName = "CollisionMechanism";
const Explosion = ({ ...props }) => {
  const spans = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    initialX: 0,
    initialY: 0,
    directionX: Math.floor(Math.random() * 80 - 40),
    directionY: Math.floor(Math.random() * -50 - 10)
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...props, className: cn("absolute z-50 h-2 w-2", props.className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 1.5, ease: "easeOut" },
        className: "absolute -inset-x-10 top-0 m-auto h-2 w-10 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent blur-sm"
      }
    ),
    spans.map((span) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.span,
      {
        initial: { x: span.initialX, y: span.initialY, opacity: 1 },
        animate: {
          x: span.directionX,
          y: span.directionY,
          opacity: 0
        },
        transition: { duration: Math.random() * 1.5 + 0.5, ease: "easeOut" },
        className: "absolute h-1 w-1 rounded-full bg-gradient-to-b from-primary to-orange-200"
      },
      span.id
    ))
  ] });
};
function Spinner({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LoaderCircle,
    {
      role: "status",
      "aria-label": "Loading",
      className: cn("size-4 animate-spin", className),
      ...props
    }
  );
}
function ModeToggle({
  asChild,
  iconOnly
}) {
  const { theme, setTheme, systemTheme } = z();
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setMounted(true);
    if (!theme) setTheme("system");
  }, [theme, setTheme]);
  const toggleTheme = reactExports.useCallback(() => {
    const currentTheme = theme === "system" ? systemTheme : theme;
    setTheme(currentTheme === "light" ? "dark" : "light");
  }, [theme, systemTheme, setTheme]);
  reactExports.useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
      if (e.key.toLowerCase() === "d" && !isInput) {
        toggleTheme();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);
  const resolvedTheme = theme === "system" ? systemTheme : theme;
  const isDark = resolvedTheme === "dark";
  if (iconOnly) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        "aria-label": "Toggle theme",
        className: "h-8 w-8 rounded-full cursor-pointer",
        onClick: toggleTheme,
        children: !mounted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : isDark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "h-4 w-4" })
      }
    );
  }
  const content = !mounted ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex w-full justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    isDark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { size: 16 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "group-data-[collapsible=icon]:hidden", children: isDark ? "Dark" : "Light" })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: asChild ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-2 cursor-pointer", onClick: toggleTheme, children: content }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      variant: "outline",
      className: "flex items-center rounded-full cursor-pointer absolute right-4 top-4",
      onClick: toggleTheme,
      children: content
    }
  ) });
}
function Nothing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(BackgroundBeamsWithCollision, { className: "min-h-screen flex justify-center items-center p-4 sm:p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModeToggle, {}),
    "Nothing is here! Go to ",
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "link", className: "cursor-pointer", children: "Home" }) })
  ] });
}
const appCss = "/assets/globals-Dx3X0Jgg.css";
const Route$e = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Upcurve" },
      {
        name: "description",
        content: "Upcurve provides minimal UI to manage and monitor your progress."
      }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg" }
    ]
  }),
  component: RootComponent,
  notFoundComponent: Nothing
});
function RootComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RootDocument, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
function RootDocument({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        ThemeProvider,
        {
          attribute: "class",
          defaultTheme: "system",
          enableSystem: true,
          disableTransitionOnChange: true,
          children: [
            children,
            /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(NetworkStatus, {})
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const getUserFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("a4563d8524c75c42a19924ba5916318db0e6eb97a2c9a54d9cf462fe232e68b2"));
const $$splitComponentImporter$c = () => import("./routes-h0UFMwkB.mjs");
const Route$d = createFileRoute()({
  loader: async () => {
    const user = await getUserFn();
    return {
      isLoggedIn: !!user
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("../_protected-DWDJ7MqE.mjs");
const Route$c = createFileRoute()({
  beforeLoad: async () => {
    const user = await getUserFn();
    if (!user) {
      throw redirect({
        to: "/auth/login"
      });
    }
    return {
      user
    };
  },
  headers: () => ({
    "Cache-Control": "private, no-store"
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./auth-8a8dfYj-.mjs");
const Route$b = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const getDashboardDataFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("faad2eb9e15ce3e5565ae77f736cc0b1c1db7c9acdea9ebd2818861f421f44ab"));
const $$splitComponentImporter$9 = () => import("./dashboard-3yBxOdQU.mjs");
const Route$a = createFileRoute()({
  loader: async ({
    context
  }) => {
    const res = await getDashboardDataFn();
    return {
      res,
      user: context.user
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const getExercisePageDataFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("0f595d4d9553e97b5e8118a63d36984ebb571b3745cfe02e7f689106033376ec"));
const addExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("78a82566b89157d85a4182ff5bb7760dd56d43b478f6e6d2b002963e4374e190"));
const addExerciseLogFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("8228224c886d201a870a593972bb4208ca4e0699313d0f47a48024a202e7cb6c"));
const updateExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("365e4acbd8bf166beeed5f2f6a070a984a105d30b31eed084a7d82ee0b37ac4f"));
const deleteExerciseFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("06e2f93b7a16d3c8599bb9ae444041e8f0d08be1ad7e36ac9f4daea7f63c2e67"));
const $$splitComponentImporter$8 = () => import("./exercise-Clid5REx.mjs");
const Route$9 = createFileRoute()({
  validateSearch: (search) => ({
    tab: typeof search.tab === "string" ? search.tab : void 0
  }),
  loader: async () => {
    return getExercisePageDataFn();
  },
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const getHabitsPageDataFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(createSsrRpc("4b16289ef1a3589c584af5cc5ea7b7588e8b252d353cdcb2ae98c792af98e144"));
const addHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("1b40c7c116153c0a653ac103ea7e3f0bf87180a5bdcc4ad02ea6b0dc825dac88"));
const editHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("89b4079b18f8ea48aa29a9994520ce16abeb455c175315a1e7008bea9c3ee24b"));
const deleteHabitFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("7603d9e0789a71b7c819dc221743b4805587412dc0feb288f1423a81edb412b3"));
const toggleHabitArchiveFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("4ea47ebd1fd92afe126c1704f14ae1ac224d7d0e3fca8f6628debcb4e92ae60e"));
const toggleHabitExecutionFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("3769878e39a5c11a20675807dddc3db6021d0cf99e69f220ce6a52f8b5f5cd08"));
const $$splitComponentImporter$7 = () => import("./habits-D9qq9Vko.mjs");
const Route$8 = createFileRoute()({
  validateSearch: (search) => ({
    tab: typeof search.tab === "string" ? search.tab : void 0
  }),
  loader: async () => {
    const today = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
    const data = await getHabitsPageDataFn({
      data: {
        today
      }
    });
    return {
      ...data,
      today
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./profile-WQ-l4lgE.mjs");
const Route$7 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const getAllTodosByUserFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("0ae396617c8cdc738d0938b197c38c288bbbf132992abd9c49632bbbc751abb5"));
const addTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("3350165972b9c8c7ae8cb3f60be0e79a48582c4aad28ada794ce214df36de913"));
const editTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("aa0388410df89d2a7ab2229d802c5223396cf2f6a37a62415c96b60db7772697"));
const deleteTodoFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("a1ceab6aae809cdc7d07821f3e5172b9acb23e84baad0b1372cdf9731ceaa8bf"));
const toggleTodoCompletionFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("2bbd38d8835dbdcc367b2030fede8e337b7b90827fbd6390f8979464fd5a4126"));
const toggleTodoArchiveFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("710e43a766c6c0627d08b0fe336aa3d343e0fe0e75480e4346bd5932ecf7449c"));
const $$splitComponentImporter$5 = () => import("./todos-Cf2RFdf5.mjs");
const Route$6 = createFileRoute()({
  validateSearch: (search) => ({
    tab: typeof search.tab === "string" ? search.tab : void 0
  }),
  loader: async () => {
    const initialTodos = await getAllTodosByUserFn();
    return {
      initialTodos
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./confirm-email-6WyKJe2t.mjs");
const Route$5 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./login-BmiCx7WJ.mjs");
const Route$4 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./reset-password-2YMdbLse.mjs");
const Route$3 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./signup--5-BiYwm.mjs");
const Route$2 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./update-password-DWuKf_Ib.mjs");
const Route$1 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const Route = createFileRoute()({
  server: {
    handlers: {
      GET: async ({ request }) => {
        return auth.handler(request);
      },
      POST: async ({ request }) => {
        return auth.handler(request);
      }
    }
  }
});
const IndexRoute = Route$d.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$e
});
const ProtectedRoute = Route$c.update({
  id: "/_protected",
  getParentRoute: () => Route$e
});
const AuthRoute = Route$b.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$e
});
const ProtectedDashboardRoute = Route$a.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => ProtectedRoute
});
const ProtectedExerciseRoute = Route$9.update({
  id: "/exercise",
  path: "/exercise",
  getParentRoute: () => ProtectedRoute
});
const ProtectedHabitsRoute = Route$8.update({
  id: "/habits",
  path: "/habits",
  getParentRoute: () => ProtectedRoute
});
const ProtectedProfileRoute = Route$7.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => ProtectedRoute
});
const ProtectedTodosRoute = Route$6.update({
  id: "/todos",
  path: "/todos",
  getParentRoute: () => ProtectedRoute
});
const AuthConfirmEmailRoute = Route$5.update({
  id: "/confirm-email",
  path: "/confirm-email",
  getParentRoute: () => AuthRoute
});
const AuthLoginRoute = Route$4.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => AuthRoute
});
const AuthResetPasswordRoute = Route$3.update({
  id: "/reset-password",
  path: "/reset-password",
  getParentRoute: () => AuthRoute
});
const AuthSignupRoute = Route$2.update({
  id: "/signup",
  path: "/signup",
  getParentRoute: () => AuthRoute
});
const AuthUpdatePasswordRoute = Route$1.update({
  id: "/update-password",
  path: "/update-password",
  getParentRoute: () => AuthRoute
});
const ApiAuthSplatRoute = Route.update({
  id: "/api/auth/$",
  path: "/api/auth/$",
  getParentRoute: () => Route$e
});
const ProtectedRouteChildren = {
  ProtectedDashboardRoute,
  ProtectedExerciseRoute,
  ProtectedHabitsRoute,
  ProtectedProfileRoute,
  ProtectedTodosRoute
};
const ProtectedRouteWithChildren = ProtectedRoute._addFileChildren(
  ProtectedRouteChildren
);
const AuthRouteChildren = {
  AuthConfirmEmailRoute,
  AuthLoginRoute,
  AuthResetPasswordRoute,
  AuthSignupRoute,
  AuthUpdatePasswordRoute
};
const AuthRouteWithChildren = AuthRoute._addFileChildren(AuthRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  ProtectedRoute: ProtectedRouteWithChildren,
  AuthRoute: AuthRouteWithChildren,
  ApiAuthSplatRoute
};
const routeTree = Route$e._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
  const router2 = createRouter({
    routeTree,
    scrollRestoration: true
  });
  return router2;
}
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Button,
  ModeToggle,
  Nothing,
  Route$d as Route,
  Route$c as Route$1,
  Route$a as Route$2,
  Route$9 as Route$3,
  Route$8 as Route$4,
  Route$7 as Route$5,
  Route$6,
  Spinner,
  addExerciseFn,
  addExerciseLogFn,
  addHabitFn,
  addTodoFn,
  buttonVariants,
  cn,
  deleteExerciseFn,
  deleteHabitFn,
  deleteTodoFn,
  editHabitFn,
  editTodoFn,
  router,
  toggleHabitArchiveFn,
  toggleHabitExecutionFn,
  toggleTodoArchiveFn,
  toggleTodoCompletionFn,
  updateExerciseFn
};
