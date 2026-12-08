import { createServerFn } from "@tanstack/react-start";
import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { todos } from "@/lib/db/schema";
import { and, desc, eq } from "drizzle-orm";

export const getAllTodosByUserFn = createServerFn({ method: "GET" }).handler(
  async () => {
    const user = await getUser();
    if (!user) return [];

    return db
      .select()
      .from(todos)
      .where(eq(todos.userId, user.id))
      .orderBy(desc(todos.createdAt));
  }
);

export const addTodoFn = createServerFn({ method: "POST" })
  .validator((data: { title: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    const [newTodo] = await db
      .insert(todos)
      .values({
        id: crypto.randomUUID(),
        title: data.title,
        userId: user.id,
      })
      .returning();

    return {
      success: true as const,
      message: "Todo created successfully.",
      data: newTodo,
    };
  });

export const editTodoFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; title: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .update(todos)
      .set({
        title: data.title,
        userId: user.id,
      })
      .where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));

    return { success: true as const };
  });

export const deleteTodoFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .delete(todos)
      .where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));

    return { success: true as const };
  });

export const toggleTodoCompletionFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; isCompleted: boolean }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .update(todos)
      .set({
        isCompleted: data.isCompleted,
        completedAt: data.isCompleted ? new Date() : null,
      })
      .where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));

    return { success: true as const };
  });

export const toggleTodoArchiveFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; isArchived: boolean }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .update(todos)
      .set({ isArchived: data.isArchived })
      .where(and(eq(todos.id, data.id), eq(todos.userId, user.id)));

    return { success: true as const };
  });
