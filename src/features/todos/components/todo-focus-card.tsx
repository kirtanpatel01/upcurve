"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { Check, SkipForward, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTodoStore } from "./todo-store-provider";
import { deriveTodoQueue } from "../utils/queue";
import { useTodoMutations } from "../utils/use-todo-mutations";

const SWIPE_THRESHOLD = 90;

export default function TodoFocusCard() {
  const todos = useTodoStore((state) => state.todos);
  const focusedId = useTodoStore((state) => state.focusedId);
  const deferredIds = useTodoStore((state) => state.deferredIds);
  const deferTodo = useTodoStore((state) => state.deferTodo);
  const { setCompleted, editTitle } = useTodoMutations();

  const { focusTodo, upNextTodos, completedToday } = useMemo(
    () => deriveTodoQueue(todos, focusedId, deferredIds),
    [todos, focusedId, deferredIds]
  );

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsEditing(false);
    setDraftTitle(focusTodo?.title ?? "");
  }, [focusTodo?.id, focusTodo?.title]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSaveTitle = async () => {
    if (!focusTodo) return;
    setIsEditing(false);
    const saved = await editTitle(focusTodo, draftTitle);
    if (!saved) {
      setDraftTitle(focusTodo.title);
    }
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (!focusTodo || isEditing) return;
    if (info.offset.x > SWIPE_THRESHOLD) {
      void setCompleted(focusTodo, true);
    } else if (info.offset.x < -SWIPE_THRESHOLD && upNextTodos.length > 0) {
      deferTodo(focusTodo.id);
    }
  };

  if (!focusTodo) {
    return (
      <div className="rounded-2xl border border-dashed bg-muted/20 px-6 py-10 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="text-base font-semibold">All caught up!</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {completedToday.length > 0
            ? `You knocked out ${completedToday.length} ${
                completedToday.length === 1 ? "task" : "tasks"
              } today. Enjoy the breathing room.`
            : "Add your next priority below to get into flow."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={focusTodo.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          drag={isEditing ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onDragEnd={handleDragEnd}
          className="relative rounded-2xl border bg-gradient-to-br from-card via-card to-primary/5 p-5 shadow-sm touch-pan-y"
        >
        <div className="mb-3 hidden sm:flex items-center justify-end">
          <span className="text-[11px] text-muted-foreground">
            Swipe right to complete
          </span>
        </div>

        <div className="min-h-[3.5rem] flex items-center">
          {isEditing ? (
            <input
              ref={inputRef}
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") void handleSaveTitle();
                if (e.key === "Escape") {
                  setDraftTitle(focusTodo.title);
                  setIsEditing(false);
                }
              }}
              className="w-full bg-transparent border-b border-primary/40 pb-1 text-xl font-semibold tracking-tight focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full text-left text-xl font-semibold leading-snug tracking-tight text-foreground hover:opacity-85 transition-opacity cursor-text"
            >
              {focusTodo.title}
            </button>
          )}
        </div>

        <div className="mt-5 flex items-center gap-2.5">
          <Button
            type="button"
            onClick={() => void setCompleted(focusTodo, true)}
            className="flex-1 h-11 rounded-xl gap-2 font-medium shadow-xs"
          >
            <Check className="h-4 w-4" />
            Mark Done
          </Button>
          {upNextTodos.length > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => deferTodo(focusTodo.id)}
              className="h-11 rounded-xl px-4 gap-1.5 text-muted-foreground hover:text-foreground"
              title="Move to end of queue"
            >
              <SkipForward className="h-4 w-4" />
              <span>Skip</span>
            </Button>
          )}
        </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
