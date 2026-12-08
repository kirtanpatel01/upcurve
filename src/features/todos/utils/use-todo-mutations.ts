"use client";

import { toast } from "sonner";
import {
  deleteTodoFn,
  editTodoFn,
  toggleTodoCompletionFn,
} from "@/src/server/todos";
import { useTodoStore } from "../components/todo-store-provider";
import { Todo } from "./types";

/**
 * Shared optimistic mutation handlers for todo items,
 * including Undo support when completing a task.
 */
export function useTodoMutations() {
  const updateTodoInStore = useTodoStore((state) => state.updateTodoInStore);
  const removeTodoFromStore = useTodoStore((state) => state.removeTodoFromStore);

  const setCompleted = async (todo: Todo, isCompleted: boolean) => {
    const prevCompletedAt = todo.completedAt;
    updateTodoInStore(todo.id, {
      isCompleted,
      completedAt: isCompleted ? new Date() : null,
    });

    try {
      const res = await toggleTodoCompletionFn({
        data: { id: todo.id, isCompleted },
      });
      if (!res.success) {
        updateTodoInStore(todo.id, {
          isCompleted: !isCompleted,
          completedAt: prevCompletedAt,
        });
        toast.error("Failed to update todo");
        return;
      }

      if (isCompleted) {
        toast.success(`Completed "${todo.title}"`, {
          action: {
            label: "Undo",
            onClick: () => {
              void setCompleted(
                { ...todo, isCompleted: true, completedAt: new Date() },
                false
              );
            },
          },
        });
      }
    } catch {
      updateTodoInStore(todo.id, {
        isCompleted: !isCompleted,
        completedAt: prevCompletedAt,
      });
      toast.error("An error occurred");
    }
  };

  const editTitle = async (todo: Todo, nextTitle: string) => {
    const trimmed = nextTitle.trim();
    if (!trimmed || trimmed === todo.title) return false;

    const previousTitle = todo.title;
    updateTodoInStore(todo.id, { title: trimmed });

    try {
      const res = await editTodoFn({
        data: { id: todo.id, title: trimmed },
      });
      if (!res.success) {
        updateTodoInStore(todo.id, { title: previousTitle });
        toast.error("Failed to update title");
        return false;
      }
      return true;
    } catch {
      updateTodoInStore(todo.id, { title: previousTitle });
      toast.error("An error occurred");
      return false;
    }
  };

  const deleteTodo = async (todo: Todo) => {
    removeTodoFromStore(todo.id);
    try {
      const res = await deleteTodoFn({ data: { id: todo.id } });
      if (!res.success) {
        toast.error("Failed to delete todo. Refresh to restore.");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  return { setCompleted, editTitle, deleteTodo };
}
