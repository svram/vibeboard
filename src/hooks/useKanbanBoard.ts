"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { Task, TaskStatus, Priority } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/constants";

function normalizeTask(t: Partial<Task> & { id: string; title: string; status: TaskStatus; order: number; createdAt: string; updatedAt: string }): Task {
  return {
    ...t,
    priority: t.priority || "medium",
    labelIds: t.labelIds || [],
  };
}

export function useKanbanBoard() {
  const [rawTasks, setTasks, isHydrated] = useLocalStorage<Task[]>(
    STORAGE_KEYS.TASKS,
    []
  );

  const tasks = rawTasks.map(normalizeTask);

  const addTask = useCallback(
    (
      title: string,
      status: TaskStatus,
      description?: string,
      priority: Priority = "medium",
      labelIds: string[] = []
    ) => {
      const now = new Date().toISOString();
      setTasks((prev) => {
        const maxOrder = prev
          .filter((t) => t.status === status)
          .reduce((max, t) => Math.max(max, t.order), -1);
        const newTask: Task = {
          id: uuidv4(),
          title,
          description,
          status,
          order: maxOrder + 1,
          priority,
          labelIds,
          createdAt: now,
          updatedAt: now,
        };
        return [...prev, newTask];
      });
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...normalizeTask(t), ...updates, updatedAt: new Date().toISOString() }
            : t
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    },
    [setTasks]
  );

  const moveTask = useCallback(
    (taskId: string, newStatus: TaskStatus, destinationIndex: number) => {
      setTasks((prev) => {
        const task = prev.find((t) => t.id === taskId);
        if (!task) return prev;

        const destTasks = prev
          .filter((t) => t.status === newStatus && t.id !== taskId)
          .sort((a, b) => a.order - b.order);

        destTasks.splice(destinationIndex, 0, {
          ...normalizeTask(task),
          status: newStatus,
          updatedAt: new Date().toISOString(),
        });

        const reordered = destTasks.map((t, i) => ({ ...t, order: i }));

        return prev
          .filter((t) => t.status !== newStatus && t.id !== taskId)
          .concat(reordered);
      });
    },
    [setTasks]
  );

  const reorderTasks = useCallback(
    (status: TaskStatus, startIndex: number, endIndex: number) => {
      setTasks((prev) => {
        const columnTasks = prev
          .filter((t) => t.status === status)
          .sort((a, b) => a.order - b.order);

        const [moved] = columnTasks.splice(startIndex, 1);
        columnTasks.splice(endIndex, 0, moved);

        const reordered = columnTasks.map((t, i) => ({ ...t, order: i }));
        const otherTasks = prev.filter((t) => t.status !== status);

        return [...otherTasks, ...reordered];
      });
    },
    [setTasks]
  );

  return { tasks, addTask, updateTask, deleteTask, moveTask, reorderTasks, isHydrated };
}
