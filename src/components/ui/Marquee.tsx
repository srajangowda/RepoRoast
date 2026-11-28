import React from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  "PROFILE SCORE • README GRADE • REPO HEALTH • SHAREABLE CARD •",
  "PROFILE SCORE • README GRADE • REPO HEALTH • SHAREABLE CARD •",
  "PROFILE SCORE • README GRADE • REPO HEALTH • SHAREABLE CARD •",
  "PROFILE SCORE • README GRADE • REPO HEALTH • SHAREABLE CARD •",
];

export function Marquee({ items = DEFAULT_ITEMS, className }: MarqueeProps) {
  return (
    <section
      aria-label="RepoRoast highlights"
      className={cn(
        "w-full bg-primary text-secondary-container py-space-lg overflow-hidden select-none",
        className
      )}
    >
      <div className="flex w-max animate-marquee whitespace-nowrap gap-space-xl">
        {items.map((text, idx) => (
          <span
            key={idx}
            className="font-headline-lg text-headline-lg uppercase tracking-tight"
          >
            {text}
          </span>
        ))}
      </div>
    </section>
  );
}
