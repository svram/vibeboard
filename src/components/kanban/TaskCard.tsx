"use client";

import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Task, Label, Priority } from "@/types";
import { PRIORITIES } from "@/lib/constants";
import { PriorityBadge } from "./PriorityBadge";
import { LabelChip } from "./LabelChip";
import { LabelManager } from "./LabelManager";

interface TaskCardProps {
  task: Task;
  index: number;
  labels: Label[];
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onCreateLabel: (name: string, color: string) => void;
}

export function TaskCard({
  task,
  index,
  labels,
  onUpdate,
  onDelete,
  onCreateLabel,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(
    task.description || ""
  );
  const [editPriority, setEditPriority] = useState<Priority>(task.priority);

  const taskLabels = labels.filter((l) => task.labelIds.includes(l.id));

  const handleSave = () => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onUpdate(task.id, {
      title: trimmed,
      description: editDescription.trim() || undefined,
      priority: editPriority,
    });
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape") {
      setEditTitle(task.title);
      setEditDescription(task.description || "");
      setEditPriority(task.priority);
      setIsEditing(false);
    }
  };

  const toggleLabel = (labelId: string) => {
    const current = task.labelIds || [];
    const next = current.includes(labelId)
      ? current.filter((id) => id !== labelId)
      : [...current, labelId];
    onUpdate(task.id, { labelIds: next });
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group card-lift bg-surface-raised border border-border-default rounded-lg p-3 mb-2 relative overflow-hidden ${
            snapshot.isDragging ? "dragging-card" : ""
          }`}
        >
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          {isEditing ? (
            <div className="animate-fade-in">
              <input
                autoFocus
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-2 py-1.5 text-sm bg-bg border border-border-default rounded-md text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Description (optional)"
                rows={2}
                className="w-full mt-2 px-2 py-1.5 text-sm bg-bg border border-border-default rounded-md text-text-primary placeholder:text-text-muted focus:outline-none resize-none"
              />
              <div className="flex gap-1 mt-2 flex-wrap">
                {PRIORITIES.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setEditPriority(p.value)}
                    className={`px-2 py-1 text-[10px] font-medium rounded-md border transition-colors ${
                      editPriority === p.value
                        ? "border-current"
                        : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                    style={{ color: p.color }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-2.5">
                <button
                  onClick={handleSave}
                  className="px-3 py-1.5 text-xs font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditTitle(task.title);
                    setEditDescription(task.description || "");
                    setEditPriority(task.priority);
                    setIsEditing(false);
                  }}
                  className="px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <PriorityBadge priority={task.priority} />
                  </div>
                  <p
                    className="text-[13px] font-medium text-text-primary cursor-pointer leading-snug"
                    onClick={() => setIsEditing(true)}
                  >
                    {task.title}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <LabelManager
                    labels={labels}
                    selectedIds={task.labelIds}
                    onToggle={toggleLabel}
                    onCreateLabel={onCreateLabel}
                  />
                  <button
                    onClick={() => onDelete(task.id)}
                    className="p-1 rounded-md text-text-muted opacity-0 group-hover:opacity-100 hover:text-danger hover:bg-danger/10 transition-all"
                    aria-label="Delete task"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>
              {task.description && (
                <p className="mt-1.5 text-xs text-text-muted leading-relaxed line-clamp-2">
                  {task.description}
                </p>
              )}
              {taskLabels.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {taskLabels.map((label) => (
                    <LabelChip key={label.id} label={label} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
