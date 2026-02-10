"use client";

import { useEffect, useRef } from "react";
import { CommandItem } from "@/types";

interface CommandPaletteProps {
  isOpen: boolean;
  query: string;
  results: CommandItem[];
  selectedIndex: number;
  onQueryChange: (q: string) => void;
  onClose: () => void;
  onNavigateUp: () => void;
  onNavigateDown: () => void;
  onExecute: () => void;
  onSetSelectedIndex: (i: number) => void;
}

const typeIcons: Record<string, string> = {
  action: "M13 10V3L4 14h7v7l9-11h-7z",
  task: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  todo: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
  note: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
};

export function CommandPalette({
  isOpen,
  query,
  results,
  selectedIndex,
  onQueryChange,
  onClose,
  onNavigateUp,
  onNavigateDown,
  onExecute,
  onSetSelectedIndex,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll selected into view
  useEffect(() => {
    if (!listRef.current) return;
    const el = listRef.current.children[selectedIndex] as HTMLElement;
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      onNavigateUp();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      onNavigateDown();
    } else if (e.key === "Enter") {
      e.preventDefault();
      onExecute();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] animate-backdrop"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-lg mx-4 bg-surface-raised border border-border-default rounded-xl shadow-2xl overflow-hidden animate-slide-down"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border-default">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search tasks, todos, notes..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-text-muted bg-surface border border-border-default rounded">
            esc
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-72 overflow-y-auto p-1.5">
          {results.length === 0 && (
            <div className="py-8 text-center text-sm text-text-muted">
              No results found
            </div>
          )}
          {results.map((item, i) => (
            <button
              key={item.id}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                i === selectedIndex
                  ? "bg-accent/10 text-text-primary"
                  : "text-text-secondary hover:bg-surface"
              }`}
              onClick={() => item.action()}
              onMouseEnter={() => onSetSelectedIndex(i)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke={i === selectedIndex ? "var(--accent)" : "var(--text-muted)"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={typeIcons[item.type] || typeIcons.action} />
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.title}</p>
                {item.subtitle && (
                  <p className="text-[11px] text-text-muted truncate">
                    {item.subtitle}
                  </p>
                )}
              </div>
              {item.type === "action" && (
                <span className="text-[10px] text-text-muted bg-surface px-1.5 py-0.5 rounded font-mono">
                  action
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-border-default text-[10px] text-text-muted">
          <span>
            <kbd className="px-1 py-0.5 font-mono bg-surface border border-border-default rounded mr-1">
              &uarr;&darr;
            </kbd>
            navigate
          </span>
          <span>
            <kbd className="px-1 py-0.5 font-mono bg-surface border border-border-default rounded mr-1">
              &crarr;
            </kbd>
            select
          </span>
        </div>
      </div>
    </div>
  );
}
