"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { TimerPhase, PomodoroSettings, PomodoroSession } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS, DEFAULT_POMODORO_SETTINGS } from "@/lib/constants";

function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

export function usePomodoro() {
  const [settings, setSettings] = useLocalStorage<PomodoroSettings>(
    STORAGE_KEYS.POMODORO_SETTINGS,
    DEFAULT_POMODORO_SETTINGS
  );
  const [sessions, setSessions] = useLocalStorage<PomodoroSession[]>(
    STORAGE_KEYS.POMODORO_SESSIONS,
    []
  );

  const [phase, setPhase] = useState<TimerPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(settings.workDuration * 60);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const todaySessions = sessions.find((s) => s.date === getTodayStr())?.count || 0;

  const totalSeconds =
    phase === "work"
      ? settings.workDuration * 60
      : phase === "break"
      ? settings.breakDuration * 60
      : settings.workDuration * 60;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (phase === "idle" || isPaused) {
      clearTimer();
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          if (phase === "work") {
            // Record session
            setSessions((prev) => {
              const today = getTodayStr();
              const existing = prev.find((s) => s.date === today);
              if (existing) {
                return prev.map((s) =>
                  s.date === today ? { ...s, count: s.count + 1 } : s
                );
              }
              return [...prev, { date: today, count: 1 }];
            });
            setPhase("break");
            return settings.breakDuration * 60;
          } else {
            setPhase("idle");
            return settings.workDuration * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [phase, isPaused, clearTimer, settings, setSessions]);

  const start = useCallback(() => {
    setPhase("work");
    setSecondsLeft(settings.workDuration * 60);
    setIsPaused(false);
  }, [settings]);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  const reset = useCallback(() => {
    clearTimer();
    setPhase("idle");
    setSecondsLeft(settings.workDuration * 60);
    setIsPaused(false);
  }, [clearTimer, settings]);

  const updateSettings = useCallback(
    (updates: Partial<PomodoroSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...updates };
        if (phase === "idle") {
          setSecondsLeft(next.workDuration * 60);
        }
        return next;
      });
    },
    [setSettings, phase]
  );

  return {
    phase,
    secondsLeft,
    totalSeconds,
    isPaused,
    todaySessions,
    settings,
    start,
    pause,
    resume,
    reset,
    updateSettings,
  };
}
