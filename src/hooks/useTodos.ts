"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { TodoItem } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/constants";

export function useTodos() {
  const [todos, setTodos, isHydrated] = useLocalStorage<TodoItem[]>(
    STORAGE_KEYS.TODOS,
    []
  );

  const addTodo = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setTodos((prev) => [
        ...prev,
        {
          id: uuidv4(),
          text: trimmed,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ]);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
    [setTodos]
  );

  const updateTodo = useCallback(
    (id: string, text: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text } : t))
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    },
    [setTodos]
  );

  return { todos, addTodo, toggleTodo, updateTodo, deleteTodo, isHydrated };
}
