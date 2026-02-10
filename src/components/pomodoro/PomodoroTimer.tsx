"use client";

import { useState } from "react";
import { usePomodoro } from "@/hooks/usePomodoro";
import { PomodoroSettings } from "./PomodoroSettings";

export function PomodoroTimer() {
  const {
    phase,
    secondsLeft,
    totalSeconds,
    isPaused,
    todaySessions,
    settings,
    start,
    pause,
    resume,
    reset,
    updateSettings,
  } = usePomodoro();

  const [showSettings, setShowSettings] = useState(false);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const progress = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0;
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const isLowTime = phase === "work" && secondsLeft <= 60 && secondsLeft > 0;

  return (
    <div className="relative flex items-center gap-2">
      {/* Circular progress */}
      <div
        className={`relative cursor-pointer ${isLowTime ? "animate-pulse-accent" : ""}`}
        onClick={() => {
          if (phase === "idle") start();
          else if (isPaused) resume();
          else pause();
        }}
        title={
          phase === "idle"
            ? "Start pomodoro"
            : isPaused
            ? "Resume"
            : "Pause"
        }
      >
        <svg width="38" height="38" viewBox="0 0 38 38">
          {/* Background circle */}
          <circle
            cx="19"
            cy="19"
            r={radius}
            fill="none"
            stroke="var(--border-default)"
            strokeWidth="2.5"
          />
          {/* Progress arc */}
          {phase !== "idle" && (
            <circle
              cx="19"
              cy="19"
              r={radius}
              fill="none"
              stroke={phase === "work" ? "var(--accent)" : "var(--column-in-progress)"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 19 19)"
              className="transition-all duration-1000 ease-linear"
            />
          )}
          {/* Center icon or time */}
          {phase === "idle" ? (
            <polygon
              points="16,13 16,25 26,19"
              fill="var(--text-muted)"
              className="transition-colors"
            />
          ) : (
            <text
              x="19"
              y="20"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-text-primary"
              style={{ fontSize: "8px", fontFamily: "var(--font-mono)" }}
            >
              {mins}:{secs.toString().padStart(2, "0")}
            </text>
          )}
        </svg>
      </div>

      {/* Info when active */}
      {phase !== "idle" && (
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">
            {phase === "work" ? "Focus" : "Break"}
          </span>
          <button
            onClick={reset}
            className="p-1 rounded text-text-muted hover:text-danger transition-colors"
            title="Reset"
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
      )}

      {/* Session count */}
      {todaySessions > 0 && (
        <span className="text-[10px] font-mono text-accent bg-accent-subtle px-1.5 py-0.5 rounded">
          {todaySessions}
        </span>
      )}

      {/* Settings button */}
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="p-1 rounded text-text-muted hover:text-text-secondary transition-colors"
        title="Timer settings"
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
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      </button>

      {showSettings && (
        <PomodoroSettings
          settings={settings}
          onUpdate={updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
