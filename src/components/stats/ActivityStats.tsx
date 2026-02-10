"use client";

interface WeekDay {
  day: string;
  label: string;
  count: number;
}

interface ActivityStatsProps {
  weekData: WeekDay[];
  todayCount: number;
  allTime: number;
  streak: number;
  maxDay: number;
}

export function ActivityStats({
  weekData,
  todayCount,
  allTime,
  streak,
  maxDay,
}: ActivityStatsProps) {
  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto">
      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-surface-raised border border-border-default rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-accent font-mono">{todayCount}</p>
          <p className="text-[10px] text-text-muted uppercase tracking-wider">Today</p>
        </div>
        <div className="bg-surface-raised border border-border-default rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-column-in-progress font-mono">{streak}</p>
          <p className="text-[10px] text-text-muted uppercase tracking-wider">Streak</p>
        </div>
        <div className="bg-surface-raised border border-border-default rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-column-completed font-mono">{allTime}</p>
          <p className="text-[10px] text-text-muted uppercase tracking-wider">Total</p>
        </div>
      </div>

      {/* Weekly bar chart */}
      <div className="bg-surface-raised border border-border-default rounded-lg p-4">
        <h3 className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider mb-3">
          This Week
        </h3>
        <div className="flex items-end gap-2 h-24">
          {weekData.map((d) => {
            const height = maxDay > 0 ? (d.count / maxDay) * 100 : 0;
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-mono text-text-muted">
                  {d.count > 0 ? d.count : ""}
                </span>
                <div className="w-full flex items-end" style={{ height: "64px" }}>
                  <div
                    className="w-full rounded-sm transition-all duration-500 ease-out"
                    style={{
                      height: `${Math.max(height, d.count > 0 ? 8 : 2)}%`,
                      backgroundColor:
                        d.count > 0
                          ? "var(--accent)"
                          : "var(--border-default)",
                      opacity: d.count > 0 ? 1 : 0.4,
                    }}
                  />
                </div>
                <span className="text-[9px] text-text-muted">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motivational */}
      {allTime === 0 && (
        <p className="text-xs text-text-muted text-center mt-2 opacity-60">
          Complete tasks to see your stats here
        </p>
      )}
    </div>
  );
}
