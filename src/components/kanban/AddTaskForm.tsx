"use client";

import { useState } from "react";
import { TaskStatus, Priority, Label } from "@/types";
import { PRIORITIES } from "@/lib/constants";
import { LabelManager } from "./LabelManager";

interface AddTaskFormProps {
  status: TaskStatus;
  labels: Label[];
  onAdd: (
    title: string,
    status: TaskStatus,
    description?: string,
    priority?: Priority,
    labelIds?: string[]
  ) => void;
  onCreateLabel: (name: string, color: string) => void;
}

export function AddTaskForm({ status, labels, onAdd, onCreateLabel }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [selectedLabelIds, setSelectedLabelIds] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed, status, undefined, priority, selectedLabelIds);
    setTitle("");
    setPriority("medium");
    setSelectedLabelIds([]);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setTitle("");
      setPriority("medium");
      setSelectedLabelIds([]);
      setIsOpen(false);
    }
  };

  const toggleLabel = (labelId: string) => {
    setSelectedLabelIds((prev) =>
      prev.includes(labelId)
        ? prev.filter((id) => id !== labelId)
        : [...prev, labelId]
    );
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full py-2 px-3 text-[13px] text-text-muted hover:text-accent rounded-lg transition-all duration-200 flex items-center gap-2 hover:bg-accent-subtle"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add task
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in-up">
      <input
        autoFocus
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Task title..."
        className="w-full px-3 py-2.5 text-sm bg-surface-raised border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none"
      />
      <div className="flex items-center gap-1 mt-2 flex-wrap">
        {PRIORITIES.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-colors ${
              priority === p.value
                ? "border-current"
                : "border-transparent opacity-40 hover:opacity-70"
            }`}
            style={{ color: p.color }}
          >
            {p.label}
          </button>
        ))}
        <LabelManager
          labels={labels}
          selectedIds={selectedLabelIds}
          onToggle={toggleLabel}
          onCreateLabel={onCreateLabel}
        />
      </div>
      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="px-3.5 py-1.5 text-xs font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors"
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => {
            setTitle("");
            setPriority("medium");
            setSelectedLabelIds([]);
            setIsOpen(false);
          }}
          className="px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
