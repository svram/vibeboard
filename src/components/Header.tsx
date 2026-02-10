"use client";

import { useRef, useCallback } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { PomodoroTimer } from "./pomodoro/PomodoroTimer";

interface HeaderProps {
  isPanelOpen: boolean;
  onTogglePanel: () => void;
  onOpenCommandPalette: () => void;
  onOpenGame: () => void;
}

const CLICK_THRESHOLD = 5;
const CLICK_WINDOW = 2000;

export function Header({
  isPanelOpen,
  onTogglePanel,
  onOpenCommandPalette,
  onOpenGame,
}: HeaderProps) {
  const clickTimesRef = useRef<number[]>([]);

  const handleLogoClick = useCallback(() => {
    const now = Date.now();
    clickTimesRef.current.push(now);
    // Only keep clicks within window
    clickTimesRef.current = clickTimesRef.current.filter(
      (t) => now - t < CLICK_WINDOW
    );
    if (clickTimesRef.current.length >= CLICK_THRESHOLD) {
      clickTimesRef.current = [];
      onOpenGame();
    }
  }, [onOpenGame]);

  return (
    <header className="glass-panel sticky top-0 z-20 h-14 flex items-center justify-between px-5 border-b">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-accent animate-cursor-blink" />
        <h1
          className="font-display text-base font-bold text-text-primary tracking-tight cursor-pointer select-none"
          onClick={handleLogoClick}
        >
          vibe<span className="text-accent">board</span>
        </h1>
      </div>

      {/* Center: Pomodoro Timer */}
      <div className="flex items-center">
        <PomodoroTimer />
      </div>

      <div className="flex items-center gap-1">
        {/* Cmd+K hint */}
        <button
          onClick={onOpenCommandPalette}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-text-muted hover:text-text-secondary hover:bg-surface border border-border-default transition-all duration-200"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <kbd className="text-[10px] font-mono">&#8984;K</kbd>
        </button>
        <ThemeToggle />
        <button
          onClick={onTogglePanel}
          className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-all duration-200"
          aria-label={isPanelOpen ? "Close panel" : "Open panel"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="15" y1="3" x2="15" y2="21" />
            {isPanelOpen && (
              <polyline points="19 15 17 12 19 9" opacity="0.5" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
