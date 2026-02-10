"use client";

import { Priority } from "@/types";
import { PRIORITIES } from "@/lib/constants";

interface PriorityBadgeProps {
  priority: Priority;
  size?: "sm" | "md";
}

export function PriorityBadge({ priority, size = "sm" }: PriorityBadgeProps) {
  const config = PRIORITIES.find((p) => p.value === priority);
  if (!config || priority === "medium") return null;

  const dotSize = size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2";

  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider`}
      style={{ color: config.color }}
      title={config.label}
    >
      <span
        className={`${dotSize} rounded-full`}
        style={{ backgroundColor: config.color }}
      />
      {size === "md" && config.label}
    </span>
  );
}
