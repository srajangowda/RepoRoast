"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function getTierGrade(score: number): string {
  if (score >= 95) return "A+";
  if (score >= 90) return "A";
  if (score >= 82) return "A-";
  if (score >= 75) return "B+";
  if (score >= 65) return "B";
  if (score >= 55) return "C+";
  if (score >= 45) return "C";
  if (score >= 30) return "D";
  return "F";
}

export interface ScoreBadgeProps {
  score: number;
  grade?: string;
  animate?: boolean;
  size?: "md" | "lg";
  className?: string;
}

export function ScoreBadge({
  score,
  grade,
  animate = true,
  size = "lg",
  className,
}: ScoreBadgeProps) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const resolvedGrade = grade || getTierGrade(score);

  useEffect(() => {
    if (!animate) {
      setDisplayScore(score);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayScore(score);
      return;
    }

    let frameId: number;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * score));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [score, animate]);

  if (size === "md") {
    return (
      <div
        className={cn(
          "w-20 h-20 rounded-xl bg-secondary-container text-primary flex flex-col items-center justify-center shrink-0 shadow-[2px_2px_0px_#ffffff]",
          className
        )}
      >
        <span className="font-headline-lg text-headline-lg leading-none">
          {resolvedGrade}
        </span>
        <span className="font-code-sm text-[10px] font-bold tracking-tight mt-0.5">
          {displayScore} / 100
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-36 h-36 lg:w-44 lg:h-44 rounded-2xl bg-secondary-container p-space-md flex flex-col justify-between items-center text-primary shadow-[4px_4px_0px_#FAF8F3] shrink-0",
        className
      )}
    >
      <span className="font-eyebrow text-[10px] lg:text-eyebrow uppercase tracking-[0.16em] text-primary/80 text-center">
        OVERALL ROAST SCORE
      </span>
      <div className="flex items-baseline justify-center tracking-tighter">
        <span className="font-display-xl text-[72px] lg:text-[96px] leading-none text-primary">
          {displayScore}
        </span>
        <span className="font-headline-sm lg:font-headline-md text-headline-sm lg:text-headline-md text-primary/70 -ml-1">
          /100
        </span>
      </div>
      <div className="w-full flex items-center justify-between pt-1 border-t border-primary/20">
        <span className="font-code-sm text-[11px] font-bold tracking-wider">
          TIER RANK
        </span>
        <span className="px-2 py-0.5 rounded bg-primary text-secondary-container font-headline-sm text-headline-sm leading-none">
          {resolvedGrade}
        </span>
      </div>
    </div>
  );
}

export function GradePill({
  grade,
  className,
}: {
  grade: string;
  className?: string;
}) {
  const isTop = grade.startsWith("A");
  const isMid = grade.startsWith("B");
  const isLow = grade === "D" || grade === "F";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-3 py-1 rounded-lg font-headline-sm text-[18px] leading-none",
        isTop && "bg-secondary-container text-primary shadow-[2px_2px_0px_#08090B]",
        isMid && "bg-primary text-secondary-container",
        !isTop && !isMid && !isLow && "bg-surface-container-high text-on-surface",
        isLow && "bg-error text-on-error",
        className
      )}
    >
      {grade}
    </span>
  );
}
