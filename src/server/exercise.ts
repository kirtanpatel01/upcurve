import { createServerFn } from "@tanstack/react-start";
import { db } from "@/lib/db";
import { exercises, exerciseLogs } from "@/lib/db/schema";
import { getUser } from "@/lib/auth";
import { and, eq, desc, inArray } from "drizzle-orm";

export const getExercisePageDataFn = createServerFn({ method: "GET" }).handler(
  async () => {
    const user = await getUser();
    if (!user) return { exercises: [], logs: [] };

    const userExercises = await db
      .select()
      .from(exercises)
      .where(eq(exercises.userId, user.id))
      .orderBy(desc(exercises.createdAt));

    if (userExercises.length === 0) {
      return { exercises: userExercises, logs: [] };
    }

    const exerciseIds = userExercises.map((e) => e.id);
    const logs = await db
      .select()
      .from(exerciseLogs)
      .where(inArray(exerciseLogs.exerciseId, exerciseIds))
      .orderBy(desc(exerciseLogs.createdAt));

    return { exercises: userExercises, logs };
  }
);

export const addExerciseFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      name: string;
      type: "reps" | "duration";
      sets: number;
      goal: number;
      durationUnit?: "sec" | "min" | "hr";
    }) => data
  )
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user) return { success: false as const, error: "Unauthorized" };

    const [newExercise] = await db
      .insert(exercises)
      .values({
        name: data.name,
        type: data.type,
        sets: data.sets,
        goal: data.goal,
        durationUnit: data.durationUnit,
        userId: user.id,
      })
      .returning();

    return { success: true as const, data: newExercise };
  });

export const addExerciseLogFn = createServerFn({ method: "POST" })
  .validator((data: { exercise_id: string; values: number[] }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user) return { success: false as const, error: "Unauthorized" };

    const [ownedExercise] = await db
      .select({ id: exercises.id })
      .from(exercises)
      .where(
        and(eq(exercises.id, data.exercise_id), eq(exercises.userId, user.id))
      )
      .limit(1);

    if (!ownedExercise) {
      return { success: false as const, error: "Exercise not found" };
    }

    await db.insert(exerciseLogs).values({
      exerciseId: data.exercise_id,
      values: data.values,
    });

    return { success: true as const };
  });

export const updateExerciseFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      name: string;
      type: "reps" | "duration";
      sets: number;
      goal: number;
      durationUnit?: "sec" | "min" | "hr";
    }) => data
  )
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user) return { success: false as const, error: "Unauthorized" };

    await db
      .update(exercises)
      .set({
        name: data.name,
        type: data.type,
        sets: data.sets,
        goal: data.goal,
        durationUnit: data.type === "duration" ? data.durationUnit : null,
      })
      .where(and(eq(exercises.id, data.id), eq(exercises.userId, user.id)));

    return { success: true as const };
  });

export const deleteExerciseFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser();
    if (!user) return { success: false as const, error: "Unauthorized" };

    await db
      .delete(exercises)
      .where(and(eq(exercises.id, data.id), eq(exercises.userId, user.id)));

    return { success: true as const };
  });
