"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { CommandItem, Task, TodoItem, Note } from "@/types";

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

interface UseCommandPaletteOptions {
  tasks: Task[];
  todos: TodoItem[];
  notes: Note[];
  onAddTask: () => void;
  onAddTodo: () => void;
  onAddNote: () => void;
  onToggleTheme: () => void;
}

export function useCommandPalette({
  tasks,
  todos,
  notes,
  onAddTask,
  onAddTodo,
  onAddNote,
  onToggleTheme,
}: UseCommandPaletteOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  // Global Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) close();
        else open();
      }
      if (e.key === "Escape" && isOpen) {
        close();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, open, close]);

  const allItems: CommandItem[] = useMemo(() => {
    const items: CommandItem[] = [];

    // Quick actions
    items.push(
      { id: "action-add-task", type: "action", title: "Add Task", subtitle: "Create a new task", action: () => { onAddTask(); close(); } },
      { id: "action-add-todo", type: "action", title: "Add Todo", subtitle: "Create a new todo", action: () => { onAddTodo(); close(); } },
      { id: "action-add-note", type: "action", title: "Add Note", subtitle: "Create a new note", action: () => { onAddNote(); close(); } },
      { id: "action-theme", type: "action", title: "Toggle Theme", subtitle: "Switch dark/light mode", action: () => { onToggleTheme(); close(); } }
    );

    // Tasks
    for (const task of tasks) {
      items.push({
        id: `task-${task.id}`,
        type: "task",
        title: task.title,
        subtitle: task.status,
        action: close,
      });
    }

    // Todos
    for (const todo of todos) {
      items.push({
        id: `todo-${todo.id}`,
        type: "todo",
        title: todo.text,
        subtitle: todo.completed ? "Completed" : "Pending",
        action: close,
      });
    }

    // Notes
    for (const note of notes) {
      items.push({
        id: `note-${note.id}`,
        type: "note",
        title: note.title,
        subtitle: note.content.slice(0, 50),
        action: close,
      });
    }

    return items;
  }, [tasks, todos, notes, onAddTask, onAddTodo, onAddNote, onToggleTheme, close]);

  const results = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 12);
    return allItems.filter((item) => fuzzyMatch(query, item.title)).slice(0, 12);
  }, [query, allItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const navigateUp = useCallback(() => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
  }, [results.length]);

  const navigateDown = useCallback(() => {
    setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
  }, [results.length]);

  const executeSelected = useCallback(() => {
    const item = results[selectedIndex];
    if (item) item.action();
  }, [results, selectedIndex]);

  return {
    isOpen,
    query,
    setQuery,
    results,
    selectedIndex,
    setSelectedIndex,
    open,
    close,
    navigateUp,
    navigateDown,
    executeSelected,
  };
}
