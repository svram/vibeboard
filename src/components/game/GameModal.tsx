"use client";

import { useState, useCallback } from "react";
import { GameHighScore } from "@/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { STORAGE_KEYS } from "@/lib/constants";
import { JumpGame } from "./JumpGame";

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GameModal({ isOpen, onClose }: GameModalProps) {
  const [highScore, setHighScore] = useLocalStorage<GameHighScore | null>(
    STORAGE_KEYS.GAME_HIGH_SCORE,
    null
  );
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = useCallback(() => {
    setIsRunning(true);
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleScoreChange = useCallback((score: number) => {
    // Score display handled by canvas
  }, []);

  const handleGameOver = useCallback(
    (score: number) => {
      if (!highScore || score > highScore.score) {
        setHighScore({ score, date: new Date().toISOString() });
      }
    },
    [highScore, setHighScore]
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center animate-backdrop"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative w-full max-w-lg mx-4 bg-surface-raised border border-border-default rounded-xl shadow-2xl overflow-hidden animate-slide-down"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-text-primary">
              vibe<span className="text-accent">Runner</span>
            </span>
            {highScore && (
              <span className="text-[10px] font-mono text-column-in-progress bg-column-in-progress/10 px-1.5 py-0.5 rounded">
                Best: {highScore.score}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-colors"
          >
            <svg
              width="16"
              height="16"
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

        {/* Game area */}
        <div className="p-4">
          {!isRunning ? (
            <div className="flex flex-col items-center justify-center h-[200px] gap-3">
              <p className="text-sm text-text-secondary">
                Jump over obstacles to score points
              </p>
              <button
                onClick={handleStart}
                className="px-5 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
              >
                Start Game
              </button>
              <p className="text-[10px] text-text-muted">
                Space or Click to jump
              </p>
            </div>
          ) : (
            <JumpGame
              isRunning={isRunning}
              onScoreChange={handleScoreChange}
              onGameOver={handleGameOver}
            />
          )}
        </div>
      </div>
    </div>
  );
}
