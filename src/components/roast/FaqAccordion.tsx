"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS = [
  {
    q: "Is RepoRoast really 100% free?",
    a: "Yes. You can analyze any public GitHub profile, generate your roast card, and get actionable README fixes without paying a cent or creating an account.",
  },
  {
    q: "Do you store my data?",
    a: "We only cache your generated scorecard for 24 hours so you can share the link. We never sell developer data or track your browsing.",
  },
  {
    q: "Is my private repo accessed?",
    a: "Never. RepoRoast strictly reads publicly available GitHub API data — your profile, public repositories, and public READMEs.",
  },
  {
    q: "How is the 0–100 score calculated?",
    a: "Your numeric score comes from a deterministic engine across 5 weighted pillars: Profile README (20%), Repo Quality (25%), README Depth (25%), Activity Cadence (15%), and Presentation (15%). AI generates the roast, strengths, and rewrite suggestions.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-space-md">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-border-ivory/60"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between text-left cursor-pointer gap-4"
            >
              <span className="font-headline-sm text-headline-sm uppercase text-primary">
                {item.q}
              </span>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-primary shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary shrink-0" />
              )}
            </button>
            {isOpen && (
              <div className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
