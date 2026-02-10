"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { Label } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS, DEFAULT_LABEL_COLORS } from "@/lib/constants";

export function useLabels() {
  const [labels, setLabels] = useLocalStorage<Label[]>(
    STORAGE_KEYS.LABELS,
    []
  );

  const addLabel = useCallback(
    (name: string, color?: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      const usedColors = new Set(labels.map((l) => l.color));
      const nextColor =
        color ||
        DEFAULT_LABEL_COLORS.find((c) => !usedColors.has(c)) ||
        DEFAULT_LABEL_COLORS[0];
      setLabels((prev) => [
        ...prev,
        { id: uuidv4(), name: trimmed, color: nextColor },
      ]);
    },
    [labels, setLabels]
  );

  const updateLabel = useCallback(
    (id: string, updates: Partial<Pick<Label, "name" | "color">>) => {
      setLabels((prev) =>
        prev.map((l) => (l.id === id ? { ...l, ...updates } : l))
      );
    },
    [setLabels]
  );

  const deleteLabel = useCallback(
    (id: string) => {
      setLabels((prev) => prev.filter((l) => l.id !== id));
    },
    [setLabels]
  );

  return { labels, addLabel, updateLabel, deleteLabel };
}
