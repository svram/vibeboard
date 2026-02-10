"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { Note } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/constants";

export function useNotes() {
  const [notes, setNotes, isHydrated] = useLocalStorage<Note[]>(
    STORAGE_KEYS.NOTES,
    []
  );

  const addNote = useCallback(
    (title: string, content: string) => {
      const now = new Date().toISOString();
      setNotes((prev) => [
        {
          id: uuidv4(),
          title: title.trim() || "Untitled",
          content: content.trim(),
          createdAt: now,
          updatedAt: now,
        },
        ...prev,
      ]);
    },
    [setNotes]
  );

  const updateNote = useCallback(
    (id: string, updates: Partial<Pick<Note, "title" | "content">>) => {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === id
            ? { ...n, ...updates, updatedAt: new Date().toISOString() }
            : n
        )
      );
    },
    [setNotes]
  );

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    },
    [setNotes]
  );

  return { notes, addNote, updateNote, deleteNote, isHydrated };
}
