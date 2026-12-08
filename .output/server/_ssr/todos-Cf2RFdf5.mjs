import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChartContainer, h as ChartTooltip, i as ChartTooltipContent, T as Tabs, e as TabsList, f as TabsTrigger, g as TabsContent, I as Input } from "./tabs-CvWj94qe.mjs";
import { F as FormApi, f as functionalUpdate, a as FieldApi } from "../_libs/tanstack__form-core.mjs";
import { u as useStore$1 } from "../_libs/tanstack__react-store.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { Route$6, cn, Button, Spinner, toggleTodoCompletionFn, editTodoFn, toggleTodoArchiveFn, deleteTodoFn, addTodoFn } from "./router-Cq49cPNa.mjs";
import { S as ScrollArea, D as Dialog, a as DialogTrigger, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-DP68549K.mjs";
import { C as Checkbox } from "./checkbox-YaJ_Q6N8.mjs";
import { C as Card, a as CardHeader, b as CardTitle, d as CardContent, c as CardDescription } from "./card-jTbMq5cd.mjs";
import { u as useNavigate, e as useSearch } from "../_libs/tanstack__react-router.mjs";
import "../_libs/next-themes.mjs";
import "./server.mjs";
import "./index-J3cvq1eR.mjs";
import "../_libs/better-auth__core.mjs";
import "../_libs/better-call.mjs";
import "../_libs/better-auth__utils.mjs";
import { e as ChevronDown, k as ChevronRight, l as Undo2, i as Archive, T as Trash2, c as Plus } from "../_libs/lucide-react.mjs";
import { i as isSameDay, s as subDays, f as format } from "../_libs/date-fns.mjs";
import { B as BarChart, C as CartesianGrid, X as XAxis, a as Bar, f as LabelList } from "../_libs/recharts.mjs";
import { c as createStore, u as useStore } from "../_libs/zustand.mjs";
import { o as object, s as string } from "../_libs/zod.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/radix-ui__react-tabs.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/tanstack__store.mjs";
import "../_libs/tanstack__pacer.mjs";
import "../_libs/@tanstack/devtools-event-client+[...].mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "node:stream";
import "../_libs/isbot.mjs";
import "node:async_hooks";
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
import "../_libs/radix-ui__react-scroll-area.mjs";
import "../_libs/radix-ui__react-checkbox.mjs";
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
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? reactExports.useLayoutEffect : reactExports.useEffect;
function useField(opts) {
  const [fieldApi] = reactExports.useState(() => {
    const api = new FieldApi({
      ...opts,
      form: opts.form,
      name: opts.name
    });
    const extendedApi = api;
    extendedApi.Field = Field;
    return extendedApi;
  });
  useIsomorphicLayoutEffect(fieldApi.mount, [fieldApi]);
  useIsomorphicLayoutEffect(() => {
    fieldApi.update(opts);
  });
  useStore$1(
    fieldApi.store,
    opts.mode === "array" ? (state) => {
      return [
        state.meta,
        Object.keys(state.value ?? []).length
      ];
    } : void 0
  );
  return fieldApi;
}
const Field = (({
  children,
  ...fieldOptions
}) => {
  const fieldApi = useField(fieldOptions);
  const jsxToDisplay = reactExports.useMemo(
    () => functionalUpdate(children, fieldApi),
    /**
     * The reason this exists is to fix an issue with the React Compiler.
     * Namely, functionalUpdate is memoized where it checks for `fieldApi`, which is a static type.
     * This means that when `state.value` changes, it does not trigger a re-render. The useMemo explicitly fixes this problem
     */
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [children, fieldApi, fieldApi.state.value, fieldApi.state.meta]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxToDisplay });
});
function LocalSubscribe({
  form,
  selector,
  children
}) {
  const data = useStore$1(form.store, selector);
  return functionalUpdate(children, data);
}
function useForm(opts) {
  const formId = reactExports.useId();
  const [formApi] = reactExports.useState(() => {
    const api = new FormApi({ ...opts, formId });
    const extendedApi = api;
    extendedApi.Field = function APIField(props) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { ...props, form: api });
    };
    extendedApi.Subscribe = function Subscribe(props) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        LocalSubscribe,
        {
          form: api,
          selector: props.selector,
          children: props.children
        }
      );
    };
    return extendedApi;
  });
  useIsomorphicLayoutEffect(formApi.mount, []);
  useIsomorphicLayoutEffect(() => {
    formApi.update(opts);
  });
  return formApi;
}
const formSchema = object({
  title: string().min(1, "Todo title is required.").max(100, "Todo title is too long.")
});
const createTodoStore = (initialState = {}) => {
  return createStore((set) => ({
    todos: [],
    isInitialized: false,
    ...initialState,
    setTodos: (todos) => set({ todos }),
    addTodoToStore: (todo) => set((state) => ({
      todos: [todo, ...state.todos]
    })),
    updateTodoInStore: (id, data) => set((state) => ({
      todos: state.todos.map((t) => t.id === id ? { ...t, ...data } : t)
    })),
    removeTodoFromStore: (id) => set((state) => ({
      todos: state.todos.filter((t) => t.id !== id)
    }))
  }));
};
const TodoStoreContext = reactExports.createContext(null);
function TodoStoreProvider({ children, initialTodos }) {
  const storeRef = reactExports.useRef(null);
  if (!storeRef.current) {
    storeRef.current = createTodoStore({
      todos: initialTodos
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TodoStoreContext.Provider, { value: storeRef.current, children });
}
function useTodoStore(selector) {
  const storeContext = reactExports.useContext(TodoStoreContext);
  if (!storeContext) {
    throw new Error("useTodoStore must be used within TodoStoreProvider");
  }
  return useStore(storeContext, selector);
}
function TodoForm() {
  const addTodoToStore = useTodoStore((state) => state.addTodoToStore);
  const form = useForm({
    defaultValues: {
      title: ""
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async ({ value }) => {
      try {
        const res = await addTodoFn({ data: value });
        if (res.success && res.data) {
          addTodoToStore(res.data);
          form.reset();
        } else {
          toast.error(res.message || "Failed to add todo");
        }
      } catch (err) {
        toast.error("An unexpected error occurred");
      }
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      },
      className: "relative flex-1",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(form.Field, { name: "title", children: (field) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "absolute left-3 text-muted-foreground", size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: field.name,
            name: field.name,
            value: field.state.value,
            onBlur: field.handleBlur,
            onChange: (e) => field.handleChange(e.target.value),
            placeholder: "Add a task...",
            className: "pl-10 bg-muted/30 border-none focus-visible:ring-1 focus-visible:ring-primary/20 transition-all rounded-xl",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(form.Subscribe, { selector: (state) => [state.isSubmitting], children: ([isSubmitting]) => isSubmitting && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) }) })
      ] }) })
    }
  );
}
function TodoItem({
  todo
}) {
  const updateTodoInStore = useTodoStore((state) => state.updateTodoInStore);
  const removeTodoFromStore = useTodoStore((state) => state.removeTodoFromStore);
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [title, setTitle] = reactExports.useState(todo.title);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);
  const handleToggleCompletion = async () => {
    const nextState = !todo.isCompleted;
    updateTodoInStore(todo.id, { isCompleted: nextState, completedAt: nextState ? /* @__PURE__ */ new Date() : null });
    try {
      const res = await toggleTodoCompletionFn({ data: { id: todo.id, isCompleted: nextState } });
      if (!res.success) {
        updateTodoInStore(todo.id, { isCompleted: !nextState, completedAt: !nextState ? /* @__PURE__ */ new Date() : null });
        toast.error("Failed to update todo");
      }
    } catch (err) {
      updateTodoInStore(todo.id, { isCompleted: !nextState, completedAt: !nextState ? /* @__PURE__ */ new Date() : null });
      toast.error("An error occurred");
    }
  };
  const handleTitleSubmit = async () => {
    if (title === todo.title) {
      setIsEditing(false);
      return;
    }
    if (title.trim() === "") {
      setTitle(todo.title);
      setIsEditing(false);
      return;
    }
    const previousTitle = todo.title;
    updateTodoInStore(todo.id, { title });
    setIsEditing(false);
    try {
      const res = await editTodoFn({ data: { id: todo.id, title } });
      if (!res.success) {
        updateTodoInStore(todo.id, { title: previousTitle });
        setTitle(previousTitle);
        toast.error("Failed to update title");
      }
    } catch (err) {
      updateTodoInStore(todo.id, { title: previousTitle });
      setTitle(previousTitle);
      toast.error("An error occurred");
    }
  };
  const handleArchive = async () => {
    const nextArchived = !todo.isArchived;
    updateTodoInStore(todo.id, { isArchived: nextArchived });
    try {
      const res = await toggleTodoArchiveFn({ data: { id: todo.id, isArchived: nextArchived } });
      if (!res.success) {
        updateTodoInStore(todo.id, { isArchived: !nextArchived });
        toast.error("Failed to update archive status");
      }
    } catch (err) {
      updateTodoInStore(todo.id, { isArchived: !nextArchived });
      toast.error("An error occurred");
    }
  };
  const handleDelete = async () => {
    removeTodoFromStore(todo.id);
    try {
      const res = await deleteTodoFn({ data: { id: todo.id } });
      if (!res.success) {
        toast.error("Failed to delete todo. Refresh to see it again.");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group flex items-center gap-3 hover:bg-muted/30 rounded-lg transition-all", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Checkbox,
      {
        checked: todo.isCompleted,
        onCheckedChange: handleToggleCompletion,
        disabled: todo.isCompleted,
        className: "w-5 h-5 rounded-full border-2 border-primary/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-300"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: inputRef,
        value: title,
        onChange: (e) => setTitle(e.target.value),
        onBlur: handleTitleSubmit,
        onKeyDown: (e) => {
          if (e.key === "Enter") handleTitleSubmit();
          if (e.key === "Escape") {
            setTitle(todo.title);
            setIsEditing(false);
          }
        },
        className: "w-full bg-transparent border-none p-0 focus:ring-0 text-[15px] font-medium"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        onClick: () => !todo.isCompleted && setIsEditing(true),
        className: cn(
          "block text-[15px] font-medium transition-all duration-300",
          todo.isCompleted ? "text-muted-foreground line-through opacity-60 cursor-default" : "text-foreground cursor-text"
        ),
        children: todo.title
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted",
          onClick: handleArchive,
          title: todo.isArchived ? "Unarchive" : "Archive",
          children: todo.isArchived ? /* @__PURE__ */ jsxRuntimeExports.jsx(Undo2, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 16 })
        }
      ),
      (!todo.isCompleted || todo.isArchived) && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
          onClick: handleDelete,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 })
        }
      )
    ] })
  ] });
}
function ArchivedDialog() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        size: "sm",
        children: "Archived"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-xl p-0 overflow-hidden border-none shadow-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "p-6 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-xl font-bold tracking-tight", children: "Archived Todos" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[60vh] pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TodoList, { view: "archived" }) }) })
    ] })
  ] });
}
function TodoList({ view = "active" }) {
  const todos = useTodoStore((state) => state.todos);
  const [showCompleted, setShowCompleted] = reactExports.useState(false);
  const activeTodos = reactExports.useMemo(() => {
    return (todos || []).filter((t) => !t.isArchived && !t.isCompleted).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [todos]);
  const completedTodos = reactExports.useMemo(() => {
    return (todos || []).filter((t) => !t.isArchived && t.isCompleted).sort((a, b) => new Date(b.completedAt || b.createdAt).getTime() - new Date(a.completedAt || a.createdAt).getTime());
  }, [todos]);
  const archivedTodos = reactExports.useMemo(() => {
    return (todos || []).filter((t) => t.isArchived).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [todos]);
  if (view === "archived") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: archivedTodos.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: archivedTodos.map((todo) => /* @__PURE__ */ jsxRuntimeExports.jsx(TodoItem, { todo }, todo.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-12 text-center text-muted-foreground opacity-40", children: "No archived todos found." }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TodoForm, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivedDialog, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[calc(100vh-10rem)] pr-3", children: activeTodos.length === 0 && completedTodos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-20 flex flex-col items-center justify-center text-center space-y-2 opacity-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "✨" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "All caught up!" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      activeTodos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: activeTodos.map((todo) => /* @__PURE__ */ jsxRuntimeExports.jsx(TodoItem, { todo }, todo.id)) }),
      completedTodos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setShowCompleted(!showCompleted),
            className: "flex items-center gap-2 text-sm text-muted-foreground/60 w-full hover:bg-muted/30 p-1.5 rounded-lg transition-colors cursor-pointer font-medium group",
            children: [
              showCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14, className: "group-hover:translate-y-0.5 transition-transform" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "group-hover:translate-x-0.5 transition-transform" }),
              "Completed (",
              completedTodos.length,
              ")"
            ]
          }
        ),
        showCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: completedTodos.map((todo) => /* @__PURE__ */ jsxRuntimeExports.jsx(TodoItem, { todo }, todo.id)) })
      ] })
    ] }) })
  ] });
}
const chartConfig = {
  views: {
    label: "Tasks"
  },
  created: {
    label: "Created",
    color: "var(--chart-3)"
  },
  completed: {
    label: "Completed",
    color: "var(--chart-2)"
  }
};
function TodosChart() {
  const todos = useTodoStore((state) => state.todos) || [];
  const [timeRange, setTimeRange] = reactExports.useState("7");
  const [activeChart, setActiveChart] = reactExports.useState("created");
  const tickInterval = reactExports.useMemo(() => {
    if (timeRange === "7") return 0;
    if (timeRange === "14") return 1;
    if (timeRange === "30") return 3;
    return 0;
  }, [timeRange]);
  const chartData = reactExports.useMemo(() => {
    const days = parseInt(timeRange);
    const lastDays = Array.from({ length: days }).map((_, i) => {
      const date = subDays(/* @__PURE__ */ new Date(), days - 1 - i);
      return {
        key: format(date, "yyyy-MM-dd"),
        label: format(date, "MMM d")
      };
    });
    const initialGrouped = lastDays.reduce((acc, { key }) => {
      acc[key] = { completed: 0, created: 0 };
      return acc;
    }, {});
    const grouped = todos.reduce((acc, todo) => {
      const createdKey = format(new Date(todo.createdAt), "yyyy-MM-dd");
      if (acc[createdKey]) {
        acc[createdKey].created += 1;
      }
      if (todo.isCompleted) {
        const completionDate = todo.completedAt ? new Date(todo.completedAt) : new Date(todo.createdAt);
        const completedKey = format(new Date(completionDate), "yyyy-MM-dd");
        if (acc[completedKey]) {
          acc[completedKey].completed += 1;
        }
      }
      return acc;
    }, initialGrouped);
    return lastDays.map(({ key, label }) => ({
      date: label,
      completed: grouped[key].completed,
      created: grouped[key].created
    }));
  }, [todos, timeRange]);
  const total = reactExports.useMemo(
    () => ({
      created: chartData.reduce((acc, curr) => acc + curr.created, 0),
      completed: chartData.reduce((acc, curr) => acc + curr.completed, 0)
    }),
    [chartData]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-col items-stretch border-b !p-0 xl:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 flex-col justify-center gap-1 px-3 sm:px-6 py-3 sm:py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Todo Trends" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Interactive activity history" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: timeRange, onValueChange: setTimeRange, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-[120px] h-8 text-xs cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select range" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "7", children: "Last 7 Days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "14", children: "Last 14 Days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "30", children: "Last 30 Days" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-t xl:border-t-0", children: ["created", "completed"].map((key) => {
        const chart = key;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            "data-active": activeChart === chart,
            className: "data-[active=true]:bg-muted/50 flex flex-1 flex-col justify-center gap-1 px-3 sm:px-6 py-3 sm:py-4 text-left even:border-l xl:border-l xl:px-8 xl:py-6 cursor-pointer data-[active=true]:text-primary",
            onClick: () => setActiveChart(chart),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: chartConfig[chart].label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg leading-none font-bold xl:text-3xl", children: total[key].toLocaleString() })
            ]
          },
          chart
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartContainer, { config: chartConfig, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      BarChart,
      {
        accessibilityLayer: true,
        data: chartData,
        margin: {
          top: 20,
          left: 0,
          right: 0
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            XAxis,
            {
              dataKey: "date",
              tickLine: false,
              axisLine: false,
              tickMargin: 8,
              interval: tickInterval,
              tickFormatter: (value) => value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartTooltip,
            {
              cursor: false,
              content: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltipContent, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Bar,
            {
              dataKey: activeChart,
              fill: `var(--color-${activeChart})`,
              radius: 8,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                LabelList,
                {
                  position: "top",
                  offset: 12,
                  className: "fill-foreground",
                  fontSize: 12
                }
              )
            }
          )
        ]
      }
    ) }) })
  ] });
}
function TodoInsights() {
  const todos = useTodoStore((state) => state.todos) || [];
  const completed = todos.filter((t) => t.isCompleted);
  const pending = todos.filter((t) => !t.isCompleted);
  const today = /* @__PURE__ */ new Date();
  const completedToday = completed.filter(
    (t) => t.completedAt ? isSameDay(new Date(t.completedAt), today) : false
  );
  const bestDay = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    completed.forEach((t) => {
      if (!t.completedAt) return;
      const day = t.completedAt.toISOString().slice(0, 10);
      map.set(day, (map.get(day) || 0) + 1);
    });
    const arr = Array.from(map, ([date, count]) => ({ date, count }));
    arr.sort((a, b) => b.count - a.count);
    return arr[0];
  }, [completed]);
  const completionRate = todos.length === 0 ? 0 : Math.round(completed.length / todos.length * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Todo Insights" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Completed Today:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: completedToday.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Pending Todos:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: pending.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Completion Rate:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium flex items-center gap-1", children: [
          completionRate,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 border-t flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Best Day:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: bestDay ? `${bestDay.date} (${bestDay.count})` : "No data" })
      ] })
    ] })
  ] });
}
function TodoTabs() {
  const navigate = useNavigate({ from: "/todos" });
  const search = useSearch({ from: "/_protected/todos" });
  const currentTab = search.tab || "todos";
  const handleTabChange = (value) => {
    navigate({
      search: (prev) => ({ ...prev, tab: value }),
      replace: true
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden p-3 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: currentTab, onValueChange: handleTabChange, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "todos", children: "Todos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "archived", children: "Archived" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "insights", children: "Insights" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "todos", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TodoList, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "archived", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[calc(100vh-7.8rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TodoList, { view: "archived" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "insights", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "h-[calc(100vh-7.8rem)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TodoInsights, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TodosChart, {})
    ] }) })
  ] }) });
}
function TodosPage() {
  const {
    initialTodos
  } = Route$6.useLoaderData();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TodoStoreProvider, { initialTodos, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 hidden lg:flex flex-col lg:flex-row gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-lg flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TodoList, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-2xl space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TodoInsights, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TodosChart, {})
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TodoTabs, {})
  ] });
}
export {
  TodosPage as component
};
