"use client";

import { Label } from "@/types";

interface LabelChipProps {
  label: Label;
  onRemove?: () => void;
}

export function LabelChip({ label, onRemove }: LabelChipProps) {
  return (
    <span
      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium max-w-[100px]"
      style={{
        backgroundColor: label.color + "18",
        color: label.color,
        border: `1px solid ${label.color}30`,
      }}
    >
      <span className="truncate">{label.name}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:opacity-70 leading-none"
        >
          &times;
        </button>
      )}
    </span>
  );
}
