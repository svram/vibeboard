"use client";

import { useState } from "react";
import { TodoItem, Note } from "@/types";
import { TodoList } from "./TodoList";
import { NotesArea } from "./NotesArea";
import { ActivityStats } from "../stats/ActivityStats";

type Tab = "todos" | "notes" | "stats";

interface WeekDay {
  day: string;
  label: string;
  count: number;
}

interface SidePanelProps {
  isOpen: boolean;
  todos: TodoItem[];
  notes: Note[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onUpdateTodo: (id: string, text: string) => void;
  onDeleteTodo: (id: string) => void;
  onAddNote: (title: string, content: string) => void;
  onUpdateNote: (id: string, updates: Partial<Pick<Note, "title" | "content">>) => void;
  onDeleteNote: (id: string) => void;
  stats: {
    weekData: WeekDay[];
    todayCount: number;
    allTime: number;
    streak: number;
    maxDay: number;
  };
}

export function SidePanel({
  isOpen,
  todos,
  notes,
  onAddTodo,
  onToggleTodo,
  onUpdateTodo,
  onDeleteTodo,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  stats,
}: SidePanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("todos");

  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: "todos", label: "Todos", count: todos.filter((t) => !t.completed).length || undefined },
    { key: "notes", label: "Notes", count: notes.length || undefined },
    { key: "stats", label: "Stats" },
  ];

  return (
    <div
      className={`border-l border-border-default bg-bg transition-all duration-300 ease-out overflow-hidden ${
        isOpen ? "w-80" : "w-0"
      }`}
    >
      <div className="w-80 h-full flex flex-col">
        <div className="flex gap-1 p-2 border-b border-border-default">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 px-3 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-accent text-white shadow-sm"
                  : "text-text-muted hover:text-text-secondary hover:bg-surface"
              }`}
            >
              {tab.label}
              {tab.count && (
                <span
                  className={`ml-1.5 text-[11px] font-mono ${
                    activeTab === tab.key ? "text-white/70" : "text-text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-hidden p-3">
          {activeTab === "todos" ? (
            <TodoList
              todos={todos}
              onAdd={onAddTodo}
              onToggle={onToggleTodo}
              onUpdate={onUpdateTodo}
              onDelete={onDeleteTodo}
            />
          ) : activeTab === "notes" ? (
            <NotesArea
              notes={notes}
              onAdd={onAddNote}
              onUpdate={onUpdateNote}
              onDelete={onDeleteNote}
            />
          ) : (
            <ActivityStats {...stats} />
          )}
        </div>
      </div>
    </div>
  );
}
