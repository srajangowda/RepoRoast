"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";

export interface RecentAnalysisEntry {
  username: string;
  score: number;
  grade: string;
  verdict: string;
  analyzedAt: string;
}

const STORAGE_KEY = "reporoast:recent";

export function saveRecentAnalysis(entry: RecentAnalysisEntry) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list: RecentAnalysisEntry[] = raw ? JSON.parse(raw) : [];
    const filtered = list.filter(
      (item) => item.username.toLowerCase() !== entry.username.toLowerCase()
    );
    const next = [entry, ...filtered].slice(0, 5);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export function RecentAnalysesStrip() {
  const [recent, setRecent] = useState<RecentAnalysisEntry[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecent(parsed.slice(0, 5));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  if (recent.length === 0) return null;

  return (
    <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin pt-space-xl">
      <div className="flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low border border-border-ivory rounded-2xl p-space-md">
        <div className="flex items-center gap-2 font-eyebrow text-eyebrow uppercase text-on-surface-variant">
          <Clock className="w-4 h-4 text-secondary" />
          <span>RECENT ANALYSES</span>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          {recent.map((item) => (
            <Link
              key={item.username}
              href={`/u/${encodeURIComponent(item.username)}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-border-ivory hover:border-primary transition-colors font-code-sm text-code-sm text-primary"
            >
              <span>@{item.username}</span>
              <span className="px-1.5 py-0.5 rounded bg-secondary-container text-primary font-bold text-[11px]">
                {item.score} ({item.grade})
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-on-surface-variant" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
