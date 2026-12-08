import { isSameDay } from "date-fns";
import { Todo } from "./types";

/**
 * Derives the ordered active focus queue (ignoring archived items),
 * today's completed items, and daily progress metrics.
 */
export function deriveTodoQueue(
  todos: Todo[],
  focusedId: string | null,
  deferredIds: string[]
) {
  const today = new Date();
  const deferredRank = new Map(deferredIds.map((id, idx) => [id, idx]));

  const active = todos
    .filter((t) => !t.isArchived && !t.isCompleted)
    .sort((a, b) => {
      if (a.id === focusedId) return -1;
      if (b.id === focusedId) return 1;

      const rankA = deferredRank.get(a.id);
      const rankB = deferredRank.get(b.id);
      if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
      if (rankA !== undefined) return 1;
      if (rankB !== undefined) return -1;

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const completedToday = todos
    .filter(
      (t) =>
        !t.isArchived &&
        t.isCompleted &&
        t.completedAt &&
        isSameDay(new Date(t.completedAt), today)
    )
    .sort(
      (a, b) =>
        new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime()
    );

  const totalForToday = active.length + completedToday.length;
  const progressPercent =
    totalForToday === 0
      ? 0
      : Math.round((completedToday.length / totalForToday) * 100);

  return {
    focusTodo: active[0] ?? null,
    upNextTodos: active.slice(1),
    completedToday,
    totalForToday,
    progressPercent,
  };
}
