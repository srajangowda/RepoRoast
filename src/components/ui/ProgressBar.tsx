import React from "react";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "lime" | "dark" | "error";
  surface?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  shimmer?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  variant = "lime",
  surface = "light",
  size = "sm",
  shimmer = false,
  className,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));

  const trackHeight =
    size === "sm" ? "h-2" : size === "md" ? "h-2.5" : "h-3";

  const trackBg =
    surface === "dark" ? "bg-[#1B1C1E]" : "bg-surface-container-high";

  const fillBg =
    variant === "lime"
      ? "bg-secondary-container"
      : variant === "dark"
      ? "bg-primary"
      : "bg-error";

  return (
    <div
      className={cn(
        "w-full rounded-full overflow-hidden relative",
        trackHeight,
        trackBg,
        className
      )}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-700 ease-out relative",
          fillBg
        )}
        style={{ width: `${pct}%` }}
      >
        {shimmer && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full animate-shimmer [background-size:200%_100%]" />
        )}
      </div>
    </div>
  );
}
