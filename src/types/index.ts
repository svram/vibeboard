export type TaskStatus = "todo" | "in-progress" | "completed";

export type Priority = "low" | "medium" | "high" | "urgent";

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  order: number;
  priority: Priority;
  labelIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface KanbanColumn {
  id: TaskStatus;
  title: string;
}

export interface CompletionEvent {
  taskId: string;
  completedAt: string;
}

export type TimerPhase = "work" | "break" | "idle";

export interface PomodoroSettings {
  workDuration: number;
  breakDuration: number;
}

export interface PomodoroSession {
  date: string;
  count: number;
}

export interface CommandItem {
  id: string;
  type: "task" | "todo" | "note" | "action";
  title: string;
  subtitle?: string;
  action: () => void;
}

export interface GameHighScore {
  score: number;
  date: string;
}
