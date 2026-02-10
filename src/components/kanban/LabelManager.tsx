"use client";

import { useState, useRef, useEffect } from "react";
import { Label } from "@/types";
import { DEFAULT_LABEL_COLORS } from "@/lib/constants";

interface LabelManagerProps {
  labels: Label[];
  selectedIds: string[];
  onToggle: (labelId: string) => void;
  onCreateLabel: (name: string, color: string) => void;
}

export function LabelManager({
  labels,
  selectedIds,
  onToggle,
  onCreateLabel,
}: LabelManagerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [selectedColor, setSelectedColor] = useState(DEFAULT_LABEL_COLORS[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    onCreateLabel(trimmed, selectedColor);
    setNewName("");
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded text-text-muted hover:text-text-secondary hover:bg-surface transition-colors"
        title="Labels"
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
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 bg-surface-raised border border-border-default rounded-lg shadow-lg z-30 animate-fade-in-up">
          <div className="p-2 max-h-40 overflow-y-auto">
            {labels.length === 0 && (
              <p className="text-[11px] text-text-muted px-2 py-1">
                No labels yet
              </p>
            )}
            {labels.map((label) => (
              <button
                key={label.id}
                type="button"
                onClick={() => onToggle(label.id)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-surface transition-colors text-left"
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: label.color }}
                />
                <span className="text-xs text-text-primary truncate flex-1">
                  {label.name}
                </span>
                {selectedIds.includes(label.id) && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="text-accent shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
          <div className="border-t border-border-default p-2">
            <div className="flex gap-1 mb-2 flex-wrap">
              {DEFAULT_LABEL_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className="w-5 h-5 rounded-full transition-transform"
                  style={{
                    backgroundColor: c,
                    transform: selectedColor === c ? "scale(1.2)" : "scale(1)",
                    boxShadow:
                      selectedColor === c ? `0 0 0 2px ${c}50` : "none",
                  }}
                />
              ))}
            </div>
            <div className="flex gap-1">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleCreate();
                  }
                }}
                placeholder="New label..."
                className="flex-1 px-2 py-1 text-xs bg-bg border border-border-default rounded text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCreate}
                className="px-2 py-1 text-xs font-medium bg-accent text-white rounded hover:bg-accent-hover transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
