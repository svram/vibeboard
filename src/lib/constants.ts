import { KanbanColumn, PomodoroSettings } from "@/types";

export const STORAGE_KEYS = {
  TASKS: "vibeboard-tasks",
  TODOS: "vibeboard-todos",
  NOTES: "vibeboard-notes",
  LABELS: "vibeboard-labels",
  COMPLETION_EVENTS: "vibeboard-completion-events",
  POMODORO_SESSIONS: "vibeboard-pomodoro-sessions",
  POMODORO_SETTINGS: "vibeboard-pomodoro-settings",
  GAME_HIGH_SCORE: "vibeboard-game-highscore",
} as const;

export const COLUMNS: KanbanColumn[] = [
  { id: "todo", title: "Todo" },
  { id: "in-progress", title: "In Progress" },
  { id: "completed", title: "Completed" },
];

export const PRIORITIES = [
  { value: "urgent" as const, label: "Urgent", color: "#e11d48" },
  { value: "high" as const, label: "High", color: "#f59e0b" },
  { value: "medium" as const, label: "Medium", color: "#3b82f6" },
  { value: "low" as const, label: "Low", color: "#6b7280" },
];

export const DEFAULT_LABEL_COLORS = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
];

export const DEFAULT_POMODORO_SETTINGS: PomodoroSettings = {
  workDuration: 25,
  breakDuration: 5,
};
