"use client";

import { useRef, useEffect } from "react";
import { PomodoroSettings as PomodoroSettingsType } from "@/types";

interface PomodoroSettingsProps {
  settings: PomodoroSettingsType;
  onUpdate: (updates: Partial<PomodoroSettingsType>) => void;
  onClose: () => void;
}

export function PomodoroSettings({
  settings,
  onUpdate,
  onClose,
}: PomodoroSettingsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute top-full right-0 mt-2 w-48 bg-surface-raised border border-border-default rounded-lg shadow-lg z-30 p-3 animate-fade-in-up"
    >
      <h4 className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider mb-3">
        Timer Settings
      </h4>
      <div className="space-y-3">
        <label className="flex items-center justify-between">
          <span className="text-xs text-text-secondary">Work (min)</span>
          <input
            type="number"
            min={1}
            max={90}
            value={settings.workDuration}
            onChange={(e) =>
              onUpdate({ workDuration: Math.max(1, Math.min(90, Number(e.target.value))) })
            }
            className="w-14 px-2 py-1 text-xs text-right bg-bg border border-border-default rounded text-text-primary focus:outline-none"
          />
        </label>
        <label className="flex items-center justify-between">
          <span className="text-xs text-text-secondary">Break (min)</span>
          <input
            type="number"
            min={1}
            max={30}
            value={settings.breakDuration}
            onChange={(e) =>
              onUpdate({ breakDuration: Math.max(1, Math.min(30, Number(e.target.value))) })
            }
            className="w-14 px-2 py-1 text-xs text-right bg-bg border border-border-default rounded text-text-primary focus:outline-none"
          />
        </label>
      </div>
    </div>
  );
}
