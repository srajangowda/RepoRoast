import React from "react";
import type { ContributionCalendar } from "@/types/roast";

export function ContributionHeatmap({
  calendar,
}: {
  calendar: ContributionCalendar;
}) {
  // Build 52 columns x 7 rows
  const days = calendar.days.slice(-364);
  const cols: Array<Array<{ date: string; count: number; level: number }>> = [];

  for (let w = 0; w < 52; w++) {
    const slice = days.slice(w * 7, w * 7 + 7);
    if (slice.length > 0) {
      cols.push(slice);
    }
  }

  const getFill = (level: number) => {
    if (level === 0) return "#1B1C1E";
    if (level === 1) return "#24262B";
    if (level === 2) return "#596c00";
    if (level === 3) return "#9ec110";
    return "#CDF22B";
  };

  return (
    <div className="lg:col-span-8 flex flex-col justify-between rounded-[20px] bg-[#08090B] text-[#FAF8F3] p-space-lg lg:p-space-xl border border-[#24262B]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm border-b border-[#24262B] mb-space-md">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-secondary-container">
              CADENCE DIAGNOSTIC
            </span>
            <h3 className="font-headline-sm text-headline-sm uppercase text-[#FAF8F3]">
              Activity Heatmap &amp; Commit Velocity
            </h3>
          </div>
          <div className="flex items-center gap-space-md font-code-sm text-code-sm">
            <span className="text-[#84847F]">
              <strong className="text-[#FAF8F3]">
                {calendar.totalContributions.toLocaleString()}
              </strong>{" "}
              Contributions in Past Year
            </span>
            <span className="text-secondary-container font-semibold bg-secondary-container/10 px-2 py-0.5 rounded">
              {calendar.currentStreak}-Day Streak
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto py-2">
          <svg
            className="w-full min-w-[620px] h-32"
            viewBox="0 0 780 112"
            fill="none"
            role="img"
            aria-label="12-month contribution heatmap"
          >
            {cols.map((week, wIdx) =>
              week.map((day, dIdx) => (
                <rect
                  key={`${wIdx}-${dIdx}`}
                  x={wIdx * 15}
                  y={dIdx * 15}
                  width="11"
                  height="11"
                  rx="2"
                  fill={getFill(day.level)}
                >
                  <title>{`${day.date}: ${day.count} contributions`}</title>
                </rect>
              ))
            )}
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between pt-space-sm border-t border-[#24262B] font-code-sm text-code-sm text-[#84847F]">
        <span>ACTIVE WEEKS: {calendar.activeWeeks} / 52</span>
        <div className="flex items-center gap-1.5">
          <span>LESS</span>
          <span className="w-2.5 h-2.5 rounded bg-[#1B1C1E]" />
          <span className="w-2.5 h-2.5 rounded bg-[#24262B]" />
          <span className="w-2.5 h-2.5 rounded bg-[#596c00]" />
          <span className="w-2.5 h-2.5 rounded bg-secondary-container" />
          <span>MORE</span>
        </div>
      </div>
    </div>
  );
}
