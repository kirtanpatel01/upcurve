import { createServerFn } from "@tanstack/react-start";
import { db } from "@/lib/db";
import { habits, habitExecutions } from "@/lib/db/schema";
import { desc, eq, and, sql, gte, asc } from "drizzle-orm";
import { getUser } from "@/lib/auth";
import { format } from "date-fns";

export const getHabitsPageDataFn = createServerFn({ method: "GET" })
  .validator((data: { today: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user) {
      return {
        habits: [],
        archivedHabits: [],
        executions: [],
        historicalStats: [],
      };
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    const startDateStr = format(startDate, "yyyy-MM-dd");

    const [activeHabits, archivedHabits, executions, historicalStats] =
      await Promise.all([
        db
          .select()
          .from(habits)
          .where(and(eq(habits.userId, user.id), eq(habits.isArchived, false)))
          .orderBy(desc(habits.createdAt)),
        db
          .select()
          .from(habits)
          .where(and(eq(habits.userId, user.id), eq(habits.isArchived, true)))
          .orderBy(desc(habits.createdAt)),
        db
          .select({
            id: habitExecutions.id,
            habitId: habitExecutions.habitId,
            date: habitExecutions.date,
            completed: habitExecutions.completed,
          })
          .from(habitExecutions)
          .innerJoin(habits, eq(habits.id, habitExecutions.habitId))
          .where(
            and(
              eq(habits.userId, user.id),
              eq(habitExecutions.date, data.today)
            )
          ),
        db
          .select({
            date: habitExecutions.date,
            count: sql<number>`cast(count(${habitExecutions.id}) as int)`,
          })
          .from(habitExecutions)
          .innerJoin(habits, eq(habits.id, habitExecutions.habitId))
          .where(
            and(
              eq(habits.userId, user.id),
              eq(habitExecutions.completed, true),
              gte(habitExecutions.date, startDateStr)
            )
          )
          .groupBy(habitExecutions.date)
          .orderBy(asc(habitExecutions.date)),
      ]);

    return {
      habits: activeHabits,
      archivedHabits,
      executions,
      historicalStats,
    };
  });

export const addHabitFn = createServerFn({ method: "POST" })
  .validator((data: { name: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db.insert(habits).values({
      name: data.name,
      userId: user.id,
    });

    return { success: true as const, message: "Habit created successfully." };
  });

export const editHabitFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; name: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .update(habits)
      .set({ name: data.name })
      .where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));

    return { success: true as const };
  });

export const deleteHabitFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .delete(habits)
      .where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));

    return { success: true as const };
  });

export const toggleHabitArchiveFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; isArchived: boolean }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    await db
      .update(habits)
      .set({ isArchived: data.isArchived })
      .where(and(eq(habits.id, data.id), eq(habits.userId, user.id)));

    return { success: true as const };
  });

export const toggleHabitExecutionFn = createServerFn({ method: "POST" })
  .validator(
    (data: { habitId: string; dateStr: string; completed: boolean }) => data
  )
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user)
      return { success: false as const, message: "You're not logged in!" };

    const [ownedHabit] = await db
      .select({ id: habits.id })
      .from(habits)
      .where(and(eq(habits.id, data.habitId), eq(habits.userId, user.id)))
      .limit(1);

    if (!ownedHabit) {
      return { success: false as const, message: "Habit not found." };
    }

    const existing = await db
      .select()
      .from(habitExecutions)
      .where(
        and(
          eq(habitExecutions.habitId, data.habitId),
          eq(habitExecutions.date, data.dateStr)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(habitExecutions)
        .set({
          completed: data.completed,
          completedAt: data.completed ? new Date() : null,
        })
        .where(eq(habitExecutions.id, existing[0].id));
    } else {
      await db.insert(habitExecutions).values({
        habitId: data.habitId,
        date: data.dateStr,
        completed: data.completed,
        completedAt: data.completed ? new Date() : null,
      });
    }

    return { success: true as const };
  });
