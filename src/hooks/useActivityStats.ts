"use client";

import { useCallback, useMemo } from "react";
import { CompletionEvent } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/constants";

function getDateStr(d: Date = new Date()) {
  return d.toISOString().split("T")[0];
}

function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(getDateStr(d));
  }
  return days;
}

export function useActivityStats() {
  const [events, setEvents] = useLocalStorage<CompletionEvent[]>(
    STORAGE_KEYS.COMPLETION_EVENTS,
    []
  );

  const recordCompletion = useCallback(
    (taskId: string) => {
      setEvents((prev) => [
        ...prev,
        { taskId, completedAt: new Date().toISOString() },
      ]);
    },
    [setEvents]
  );

  const stats = useMemo(() => {
    const today = getDateStr();
    const last7 = getLast7Days();

    const countsByDay = new Map<string, number>();
    for (const e of events) {
      const day = e.completedAt.split("T")[0];
      countsByDay.set(day, (countsByDay.get(day) || 0) + 1);
    }

    const weekData = last7.map((day) => ({
      day,
      label: new Date(day + "T12:00:00").toLocaleDateString("en", { weekday: "short" }),
      count: countsByDay.get(day) || 0,
    }));

    const todayCount = countsByDay.get(today) || 0;
    const allTime = events.length;

    // Streak: consecutive days ending today (or yesterday)
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const dayStr = getDateStr(d);
      if ((countsByDay.get(dayStr) || 0) > 0) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        if (i === 0) {
          // today has 0, check if yesterday started streak
          d.setDate(d.getDate() - 1);
          continue;
        }
        break;
      }
    }

    const maxDay = Math.max(...weekData.map((w) => w.count), 1);

    return { weekData, todayCount, allTime, streak, maxDay };
  }, [events]);

  return { ...stats, recordCompletion };
}
