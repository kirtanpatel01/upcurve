import { ExerciseLog } from "./types";
import { subDays, subMonths, startOfDay } from "date-fns";

export function secondsToHMS(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return { h, m, s };
}

export function hmsToSeconds(h: number, m: number, s: number) {
  return h * 3600 + m * 60 + s;
}

export function formatSeconds(totalSeconds: number) {
  if (totalSeconds === 0) return "0s";
  const { h, m, s } = secondsToHMS(totalSeconds);
  const parts = [];
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  if (s > 0 || parts.length === 0) parts.push(`${s}s`);
  return parts.join(" ");
}


export type TimeRange = "today" | "yesterday" | "lastWeek" | "lastMonth";

export function filterLogsByRange(logs: ExerciseLog[], range: TimeRange) {
  const now = new Date();
  const start = startOfDay(now).getTime();

  return logs.filter((log) => {
    const logTime = new Date(log.createdAt).getTime();

    switch (range) {
      case "today":
        return logTime >= start;
      case "yesterday": {
        const yesterday = subDays(now, 1);
        const yStart = startOfDay(yesterday).getTime();
        return logTime >= yStart && logTime < start;
      }
      case "lastWeek":
        return logTime >= startOfDay(subDays(now, 7)).getTime();
      case "lastMonth":
        return logTime >= startOfDay(subMonths(now, 1)).getTime();
      default:
        return true;
    }
  });
}
