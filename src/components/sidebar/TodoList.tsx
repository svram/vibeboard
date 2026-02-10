"use client";

import { useState } from "react";
import { TodoItem as TodoItemType } from "@/types";

interface TodoListProps {
  todos: TodoItemType[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({
  todos,
  onAdd,
  onToggle,
  onUpdate,
  onDelete,
}: TodoListProps) {
  const [newTodo, setNewTodo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    onAdd(newTodo);
    setNewTodo("");
  };

  const completed = todos.filter(t => t.completed).length;

  return (
    <div className="flex flex-col h-full">
      {todos.length > 0 && (
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-[11px] font-mono text-text-muted">
            {completed}/{todos.length} done
          </span>
          <div className="flex-1 mx-3 h-1 bg-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
              style={{ width: `${todos.length > 0 ? (completed / todos.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
      <div className="flex-1 overflow-y-auto space-y-0.5 mb-3">
        {todos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-text-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-40">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p className="text-[13px] opacity-60">No todos yet</p>
            <p className="text-[11px] mt-1 opacity-40">Add one below to get started</p>
          </div>
        )}
        {todos.map((todo) => (
          <TodoItemRow
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a todo..."
          className="flex-1 px-3 py-2.5 text-sm bg-surface-raised border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2.5 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
        >
          Add
        </button>
      </form>
    </div>
  );
}

function TodoItemRow({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}: {
  todo: TodoItemType;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      onUpdate(todo.id, trimmed);
    }
    setIsEditing(false);
  };

  return (
    <div className="group flex items-start gap-2.5 px-2 py-2 rounded-lg hover:bg-surface transition-colors">
      <button
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 shrink-0 w-[18px] h-[18px] rounded border-[1.5px] transition-all duration-200 flex items-center justify-center ${
          todo.completed
            ? "bg-accent border-accent"
            : "border-border-default hover:border-accent"
        }`}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.completed && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>
      {isEditing ? (
        <input
          autoFocus
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") {
              setEditText(todo.text);
              setIsEditing(false);
            }
          }}
          className="flex-1 px-1 py-0 text-sm bg-transparent border-b border-accent text-text-primary focus:outline-none"
        />
      ) : (
        <span
          onClick={() => setIsEditing(true)}
          className={`flex-1 text-[13px] cursor-pointer leading-snug transition-colors duration-200 ${
            todo.completed
              ? "line-through text-text-muted"
              : "text-text-secondary"
          }`}
        >
          {todo.text}
        </span>
      )}
      <button
        onClick={() => onDelete(todo.id)}
        className="shrink-0 p-0.5 rounded text-text-muted opacity-0 group-hover:opacity-100 hover:text-danger transition-all"
        aria-label="Delete todo"
      >
        <svg
          width="12"
          height="12"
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
  );
}
