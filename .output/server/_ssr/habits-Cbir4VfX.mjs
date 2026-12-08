import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as Checkbox } from "./checkbox-B7gslRGn.mjs";
import { C as ChartContainer, e as Select, f as SelectTrigger, g as SelectValue, h as SelectContent, i as SelectItem, k as ChartTooltip, l as ChartTooltipContent, D as Drawer, a as DrawerTrigger, b as DrawerContent, c as DrawerHeader, d as DrawerTitle, S as ScrollArea, I as Input } from "./drawer-SoxS5eoD.mjs";
import { Route$4 as Route$8, cn, Button, toggleHabitArchiveFn, deleteHabitFn, editHabitFn, toggleHabitExecutionFn, addHabitFn } from "./router-DE4e1ZQg.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent, e as CardFooter } from "./card-DdoVkTlD.mjs";
import "../_libs/vaul.mjs";
import "../_libs/next-themes.mjs";
import "./server.mjs";
import "./index-J3cvq1eR.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { c as CircleCheck, g as ChevronDown, j as ArchiveRestore, T as Trash2, d as ChartColumn, k as Pen, l as Archive, e as Plus } from "../_libs/lucide-react.mjs";
import { f as format, s as subDays } from "../_libs/date-fns.mjs";
import { b as RadialBarChart, P as PolarGrid, c as RadialBar, d as PolarRadiusAxis, L as Label, A as AreaChart, C as CartesianGrid, Y as YAxis, X as XAxis, e as Area } from "../_libs/recharts.mjs";
import { c as createStore, u as useStore } from "../_libs/zustand.mjs";
import { R as Root2, I as Item, H as Header, T as Trigger2, C as Content2 } from "../_libs/radix-ui__react-accordion.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/radix-ui__react-checkbox.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-scroll-area.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/lodash.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
import "../_libs/radix-ui__react-collapsible.mjs";
const createHabitStore = (initialState = {}) => {
  return createStore((set) => ({
    activeHabits: [],
    archivedHabits: [],
    executions: [],
    historicalData: [],
    today: "",
    isInitialized: false,
    ...initialState,
    setInitialData: (habits, archived, execs, historical, today) => set({
      activeHabits: habits,
      archivedHabits: archived,
      executions: execs,
      historicalData: historical,
      today,
      isInitialized: true
    }),
    addHabit: (habit) => set((state) => ({ activeHabits: [habit, ...state.activeHabits] })),
    removeActiveHabit: (id) => set((state) => ({ activeHabits: state.activeHabits.filter((h) => h.id !== id) })),
    removeArchivedHabit: (id) => set((state) => ({ archivedHabits: state.archivedHabits.filter((h) => h.id !== id) })),
    updateHabitName: (id, name) => set((state) => ({
      activeHabits: state.activeHabits.map((h) => h.id === id ? { ...h, name } : h)
    })),
    toggleArchive: (habit) => set((state) => {
      const isArchiving = !habit.isArchived;
      if (isArchiving) {
        return {
          activeHabits: state.activeHabits.filter((h) => h.id !== habit.id),
          archivedHabits: [{ ...habit, isArchived: true }, ...state.archivedHabits]
        };
      } else {
        return {
          archivedHabits: state.archivedHabits.filter((h) => h.id !== habit.id),
          activeHabits: [{ ...habit, isArchived: false }, ...state.activeHabits]
        };
      }
    }),
    toggleExecution: (habitId) => set((state) => {
      const existing = state.executions.find((e) => e.habitId === habitId);
      if (existing) {
        return {
          executions: state.executions.map(
            (e) => e.habitId === habitId ? { ...e, completed: !e.completed } : e
          )
        };
      }
      return {
        executions: [
          ...state.executions,
          { id: crypto.randomUUID(), habitId, date: state.today, completed: true }
        ]
      };
    })
  }));
};
const HabitStoreContext = reactExports.createContext(null);
function HabitStoreProvider({
  initialHabits,
  initialArchivedHabits,
  initialExecutions,
  historicalStats,
  today,
  children
}) {
  const storeRef = reactExports.useRef(null);
  if (!storeRef.current) {
    storeRef.current = createHabitStore({
      activeHabits: initialHabits,
      archivedHabits: initialArchivedHabits,
      executions: initialExecutions,
      historicalData: historicalStats,
      today,
      isInitialized: true
    });
  }
  reactExports.useEffect(() => {
    if (storeRef.current) {
      storeRef.current.getState().setInitialData(
        initialHabits,
        initialArchivedHabits,
        initialExecutions,
        historicalStats,
        today
      );
    }
  }, [initialHabits, initialArchivedHabits, initialExecutions, historicalStats, today]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(HabitStoreContext.Provider, { value: storeRef.current, children });
}
function useHabitStore(selector) {
  const storeContext = reactExports.useContext(HabitStoreContext);
  if (!storeContext) {
    throw new Error("useHabitStore must be used within HabitStoreProvider");
  }
  return useStore(storeContext, selector);
}
function HabitItem({ habit }) {
  const executions = useHabitStore((state) => state.executions);
  const today = useHabitStore((state) => state.today);
  const updateHabitName = useHabitStore((state) => state.updateHabitName);
  const toggleArchive = useHabitStore((state) => state.toggleArchive);
  const toggleExecution = useHabitStore((state) => state.toggleExecution);
  const [editing, setEditing] = reactExports.useState(false);
  const [editName, setEditName] = reactExports.useState(habit.name);
  const inputRef = reactExports.useRef(null);
  const isCompleted = executions.find((e) => e.habitId === habit.id)?.completed === true;
  reactExports.useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);
  const handleToggleExecution = async (checked) => {
    const newStatus = checked === true;
    toggleExecution(habit.id);
    const res = await toggleHabitExecutionFn({
      data: { habitId: habit.id, dateStr: today, completed: newStatus }
    });
    if (!res.success) toast.error("Failed to update execution");
  };
  const handleSaveEdit = async () => {
    const name = editName.trim();
    setEditing(false);
    if (!name || name === habit.name) {
      setEditName(habit.name);
      return;
    }
    updateHabitName(habit.id, name);
    await editHabitFn({ data: { id: habit.id, name } });
  };
  const handleToggleArchive = async () => {
    toggleArchive(habit);
    await toggleHabitArchiveFn({ data: { id: habit.id, isArchived: !habit.isArchived } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-row items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center space-x-3 flex-1", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 mr-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        ref: inputRef,
        value: editName,
        onChange: (e) => setEditName(e.target.value),
        onBlur: handleSaveEdit,
        onKeyDown: (e) => e.key === "Enter" && handleSaveEdit(),
        className: "h-8 text-sm"
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          id: habit.id,
          checked: isCompleted,
          onCheckedChange: handleToggleExecution
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: habit.id,
          className: `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer ${isCompleted ? "text-muted-foreground line-through" : ""}`,
          children: habit.name
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: () => setEditing(true),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: handleToggleArchive,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "h-4 w-4" })
        }
      )
    ] })
  ] });
}
function AddHabit() {
  const [isAdding, setIsAdding] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const addHabit = useHabitStore((state) => state.addHabit);
  const removeActiveHabit = useHabitStore((state) => state.removeActiveHabit);
  reactExports.useEffect(() => {
    if (isAdding && inputRef.current) inputRef.current.focus();
  }, [isAdding]);
  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!name.trim()) {
      setIsAdding(false);
      return;
    }
    const habitName = name.trim();
    setName("");
    setIsAdding(false);
    const tempId = crypto.randomUUID();
    addHabit({
      id: tempId,
      name: habitName,
      isArchived: false,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date(),
      userId: ""
    });
    const res = await addHabitFn({ data: { name: habitName } });
    if (!res.success) {
      toast.error(res.message || "Failed to add habit");
      removeActiveHabit(tempId);
    }
  };
  if (!isAdding) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        onClick: () => setIsAdding(true),
        className: "w-full justify-start",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          " Add Habit"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSubmit, className: "flex items-center space-x-2 px-3 mt-2 border rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Input,
    {
      ref: inputRef,
      value: name,
      onChange: (e) => setName(e.target.value),
      onBlur: () => {
        if (!name.trim()) setIsAdding(false);
        else handleSubmit();
      },
      placeholder: "Habit name...",
      className: "flex-1 h-8 border-none shadow-none focus-visible:ring-0 px-0"
    }
  ) });
}
function HabitList() {
  const activeHabits = useHabitStore((state) => state.activeHabits);
  const executions = useHabitStore((state) => state.executions);
  const activeCount = activeHabits.length;
  const completedCount = activeHabits.filter(
    (h) => executions.find((e) => e.habitId === h.id && e.completed === true)
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col space-y-1 bg-primary text-primary-foreground px-3 py-2 rounded-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold", children: [
        "Today, ",
        format(/* @__PURE__ */ new Date(), "MMM d")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
        completedCount,
        " of ",
        activeCount,
        " habits completed"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      activeHabits.map((habit) => /* @__PURE__ */ jsxRuntimeExports.jsx(HabitItem, { habit }, habit.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AddHabit, {})
    ] })
  ] });
}
function Empty({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "empty",
      className: cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border-dashed p-4 text-center text-balance md:p-12",
        className
      ),
      ...props
    }
  );
}
function EmptyHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "empty-header",
      className: cn(
        "flex max-w-sm flex-col items-center gap-2 text-center",
        className
      ),
      ...props
    }
  );
}
const emptyMediaVariants = cva(
  "flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-6"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function EmptyMedia({
  className,
  variant = "default",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "empty-icon",
      "data-variant": variant,
      className: cn(emptyMediaVariants({ variant, className })),
      ...props
    }
  );
}
function EmptyTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "empty-title",
      className: cn("text-lg font-medium tracking-tight", className),
      ...props
    }
  );
}
function EmptyDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "empty-description",
      className: cn(
        "text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4",
        className
      ),
      ...props
    }
  );
}
function ArchivedHabits() {
  const archivedHabits = useHabitStore((state) => state.archivedHabits);
  const toggleArchive = useHabitStore((state) => state.toggleArchive);
  const removeArchivedHabit = useHabitStore((state) => state.removeArchivedHabit);
  if (archivedHabits.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { className: "py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(EmptyHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyMedia, { variant: "icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveRestore, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyTitle, { children: "No archived habits" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyDescription, { children: "Your archive is currently empty." })
    ] }) });
  }
  const handleRestore = async (habit) => {
    toggleArchive(habit);
    await toggleHabitArchiveFn({ data: { id: habit.id, isArchived: false } });
  };
  const handleDelete = async (id) => {
    removeArchivedHabit(id);
    await deleteHabitFn({ data: { id } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: archivedHabits.map((habit) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between px-2 border border-border/50 rounded-md bg-muted/30",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground line-through", children: habit.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => handleRestore(habit),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveRestore, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => handleDelete(habit.id),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
            }
          )
        ] })
      ]
    },
    habit.id
  )) });
}
function InsightsRadialChart() {
  const activeCount = useHabitStore((state) => state.activeHabits.length);
  const completedCount = useHabitStore((state) => state.activeHabits.filter(
    (h) => state.executions.find((e) => e.habitId === h.id && e.completed === true)
  ).length);
  const radialData = [
    { name: "Completed", value: completedCount, fill: "var(--color-completed)" }
  ];
  const radialConfig = {
    value: { label: "Completed" },
    completed: { label: "Completed", color: "var(--chart-2)" }
  };
  const endAngle = activeCount > 0 ? completedCount / activeCount * 360 : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Today's Progress" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: format(/* @__PURE__ */ new Date(), "MMMM do, yyyy") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChartContainer,
      {
        config: radialConfig,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          RadialBarChart,
          {
            data: radialData,
            startAngle: 90,
            endAngle: 90 - endAngle,
            innerRadius: 65,
            outerRadius: 90,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PolarGrid,
                {
                  gridType: "circle",
                  radialLines: false,
                  stroke: "none",
                  className: "first:fill-muted last:fill-background",
                  polarRadius: [71, 59]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(RadialBar, { dataKey: "value", background: true, cornerRadius: 10 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PolarRadiusAxis, { tick: false, tickLine: false, axisLine: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  content: ({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "text",
                        {
                          x: viewBox.cx,
                          y: viewBox.cy,
                          textAnchor: "middle",
                          dominantBaseline: "middle",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "tspan",
                              {
                                x: viewBox.cx,
                                y: viewBox.cy,
                                className: "fill-foreground text-3xl font-bold",
                                children: completedCount
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "tspan",
                              {
                                x: viewBox.cx,
                                y: (viewBox.cy || 0) + 24,
                                className: "fill-muted-foreground",
                                children: [
                                  "/ ",
                                  activeCount,
                                  " Habits"
                                ]
                              }
                            )
                          ]
                        }
                      );
                    }
                  }
                }
              ) })
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardFooter, { className: "flex-col gap-2 text-sm text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "leading-none text-muted-foreground", children: completedCount === activeCount && activeCount > 0 ? "All habits completed! Great job!" : `${activeCount - completedCount} more to go for today.` }) })
  ] });
}
function InsightsAreaChart() {
  const historicalData = useHabitStore((state) => state.historicalData);
  const [timeRange, setTimeRange] = reactExports.useState("30d");
  const filteredData = reactExports.useMemo(() => {
    const daysToSubtract = timeRange === "30d" ? 30 : 7;
    const fullRange = Array.from({ length: daysToSubtract }).map((_, i) => {
      const d = subDays(/* @__PURE__ */ new Date(), daysToSubtract - 1 - i);
      const dStr = format(d, "yyyy-MM-dd");
      const found = historicalData.find((hd) => hd.date === dStr);
      return {
        dateStr: dStr,
        displayDate: format(d, "MMM dd"),
        count: found ? found.count : 0
      };
    });
    return fullRange;
  }, [historicalData, timeRange]);
  const areaConfig = {
    count: { label: "Completed", color: "var(--chart-2)" }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex items-center gap-2 space-y-0 border-b sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid flex-1 gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Completion History" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Showing completed habits over time" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: timeRange, onValueChange: setTimeRange, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-[110px] rounded-lg sm:ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Last 30 days" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "rounded-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "30d", className: "rounded-lg", children: "30 days" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "7d", className: "rounded-lg", children: "7 days" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartContainer, { config: areaConfig, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: filteredData, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "fillCount", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "var(--color-count)", stopOpacity: 0.8 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "var(--color-count)", stopOpacity: 0.1 })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        YAxis,
        {
          tickLine: false,
          axisLine: false,
          tickMargin: 8,
          allowDecimals: false,
          fontSize: 12,
          width: 16
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        XAxis,
        {
          dataKey: "displayDate",
          tickLine: false,
          axisLine: false,
          tickMargin: 16,
          minTickGap: 0
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ChartTooltip,
        {
          cursor: false,
          content: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltipContent, { indicator: "line" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Area,
        {
          dataKey: "count",
          type: "linear",
          fill: "url(#fillCount)",
          fillOpacity: 0.4,
          stroke: "var(--color-count)"
        }
      )
    ] }) }) })
  ] });
}
function HabitInsightsDrawer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Drawer, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        className: "h-8 gap-1.5 rounded-full text-xs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-3.5 w-3.5" }),
          "Insights"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { children: "Habit Insights" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-[75vh] px-4 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InsightsRadialChart, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InsightsAreaChart, {})
      ] }) })
    ] })
  ] });
}
function HabitSummaryHeader() {
  const habits = useHabitStore((state) => state.activeHabits);
  const executions = useHabitStore((state) => state.executions);
  const completedCount = habits.filter(
    (h) => executions.some((e) => e.habitId === h.id && e.completed)
  ).length;
  const totalCount = habits.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold tracking-tight truncate", children: "Today's Habits" }),
        completedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
          completedCount
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: totalCount === 0 ? "Add a daily ritual to get started" : `${completedCount} of ${totalCount} completed` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(HabitInsightsDrawer, {}) })
  ] });
}
function Accordion({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Trigger2,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "accordion-content",
      className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}
function HabitsPage() {
  const {
    habits,
    archivedHabits,
    executions,
    historicalStats,
    today
  } = Route$8.useLoaderData();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(HabitStoreProvider, { initialHabits: habits, initialArchivedHabits: archivedHabits, initialExecutions: executions, historicalStats: historicalStats || [], today, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:flex-row md:items-start", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 max-w-lg space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HabitSummaryHeader, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HabitList, {}),
      archivedHabits?.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, className: "mt-4 border-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionItem, { value: "archived", className: "border-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionTrigger, { className: "hover:no-underline opacity-60 text-sm", children: [
          "View Archived Habits (",
          archivedHabits.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivedHabits, {}) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block w-full max-w-md 2xl:max-w-lg space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InsightsRadialChart, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InsightsAreaChart, {})
    ] })
  ] }) });
}
export {
  HabitsPage as component
};
