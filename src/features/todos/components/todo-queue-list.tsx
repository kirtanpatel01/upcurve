"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpToLine, PartyPopper, RotateCcw, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTodoStore } from "./todo-store-provider";
import { deriveTodoQueue } from "../utils/queue";
import { Todo } from "../utils/types";
import { useTodoMutations } from "../utils/use-todo-mutations";

function QueueItemRow({ todo }: { todo: Todo }) {
  const promoteToFocus = useTodoStore((state) => state.promoteToFocus);
  const { setCompleted, editTitle, deleteTodo } = useTodoMutations();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(todo.title);
  }, [todo.title]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSave = async () => {
    setIsEditing(false);
    const saved = await editTitle(todo, title);
    if (!saved) {
      setTitle(todo.title);
    }
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="group flex min-h-12 items-center gap-3 rounded-xl border bg-card/60 px-3.5 py-2 transition-colors hover:bg-muted/40"
    >
      <Checkbox
        checked={todo.isCompleted}
        onCheckedChange={() => void setCompleted(todo, true)}
        aria-label={`Complete ${todo.title}`}
        className="h-5 w-5 rounded-full border-2 border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") void handleSave();
              if (e.key === "Escape") {
                setTitle(todo.title);
                setIsEditing(false);
              }
            }}
            className="w-full bg-transparent text-sm font-medium focus:outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="w-full truncate text-left text-sm font-medium text-foreground cursor-text"
          >
            {todo.title}
          </button>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => promoteToFocus(todo.id)}
          title="Move to Focus"
          aria-label={`Focus on ${todo.title}`}
          className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10"
        >
          <ArrowUpToLine className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => void deleteTodo(todo)}
          title="Delete task"
          aria-label={`Delete ${todo.title}`}
          className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </motion.li>
  );
}

export default function TodoQueueList() {
  const todos = useTodoStore((state) => state.todos);
  const focusedId = useTodoStore((state) => state.focusedId);
  const deferredIds = useTodoStore((state) => state.deferredIds);
  const { setCompleted } = useTodoMutations();

  const { upNextTodos, completedToday } = useMemo(
    () => deriveTodoQueue(todos, focusedId, deferredIds),
    [todos, focusedId, deferredIds]
  );

  return (
    <div className="space-y-4">
      {upNextTodos.length > 0 && (
        <section aria-label="Up Next Queue" className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-semibold tracking-wider text-muted-foreground">
              Up Next ({upNextTodos.length})
            </h2>
          </div>

          <ul className="space-y-2">
            <AnimatePresence initial={false}>
              {upNextTodos.map((todo) => (
                <QueueItemRow key={todo.id} todo={todo} />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      )}

      {completedToday.length > 0 && (
        <div className="pt-1 flex justify-center">
          <Drawer>
            <DrawerTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-9 gap-2 rounded-full bg-muted/50 px-4 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <PartyPopper className="h-3.5 w-3.5 text-primary" />
                <span>
                  {completedToday.length}{" "}
                  {completedToday.length === 1 ? "win" : "wins"} today
                </span>
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader className="text-left">
                <DrawerTitle>Today&apos;s Wins ({completedToday.length})</DrawerTitle>
                <DrawerDescription>
                  Tasks you completed today. Tap undo to bring one back.
                </DrawerDescription>
              </DrawerHeader>
              <ScrollArea className="max-h-[55vh] px-4 pb-6">
                <ul className="space-y-2">
                  {completedToday.map((todo) => (
                    <li
                      key={todo.id}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-xl border bg-muted/20 px-3.5 py-2"
                    >
                      <span className="text-sm text-muted-foreground line-through truncate">
                        {todo.title}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => void setCompleted(todo, false)}
                        className="h-8 gap-1.5 text-xs shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Undo
                      </Button>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </DrawerContent>
          </Drawer>
        </div>
      )}
    </div>
  );
}
