"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Terminal, Loader2 } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ErrorStateView } from "@/components/roast/ErrorStateView";
import { saveRecentAnalysis } from "@/components/roast/RecentAnalysesStrip";
import { PageShell } from "@/components/layout/PageShell";
import type { RoastReport } from "@/types/roast";

const STEPS = [
  { id: "profile", label: "Fetching profile data" },
  { id: "repos", label: "Reading repository manifests" },
  { id: "readmes", label: "Scanning READMEs & code smells" },
  { id: "activity", label: "Checking commit timestamps & cadence" },
  { id: "verdict", label: "Compiling brutal verdict & grade letter" },
] as const;

const TIPS = [
  "PRO TIP: RECRUITERS SPEND 7 SECONDS ON A README. MAKE LINE 1 COUNT.",
  "INSIGHT: 84% OF REPOS HAVE AN EMPTY OR OUTDATED LICENSE FILE.",
  "TIP: PIN YOUR 6 BEST ORIGINAL REPOS AND ARCHIVE STALE FORKS.",
  "OBSERVATION: A CLEAR INSTALL + QUICKSTART SECTION DOUBLES STAR CONVERSION.",
];

export default function AnalyzePage() {
  const params = useParams<{ username: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const username = decodeURIComponent(params.username || "");
  const force = searchParams.get("force") === "1";

  const [progress, setProgress] = useState(12);
  const [activeIndex, setActiveIndex] = useState(0);
  const [repoDetail, setRepoDetail] = useState<string | null>(null);
  const [tipIndex, setTipIndex] = useState(0);
  const [errorState, setErrorState] = useState<{
    code: "NOT_FOUND" | "RATE_LIMIT" | "TOO_FEW_REPOS" | "API_ERROR";
    message: string;
  } | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const tipTimer = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
    }, 4000);
    return () => clearInterval(tipTimer);
  }, []);

  useEffect(() => {
    if (!username) return;
    setErrorState(null);
    setProgress(15);
    setActiveIndex(0);

    const url = `/api/analyze/${encodeURIComponent(username)}?stream=1${
      force ? "&force=1" : ""
    }`;
    const es = new EventSource(url);

    es.addEventListener("progress", (e) => {
      try {
        const data = JSON.parse((e as MessageEvent).data) as {
          step: string;
          progress: number;
          detail?: string;
        };
        setProgress(data.progress);
        const idx = STEPS.findIndex((s) => s.id === data.step);
        if (idx >= 0) setActiveIndex(idx);
        if (data.detail) setRepoDetail(data.detail);
      } catch {
        // ignore parse error
      }
    });

    es.addEventListener("complete", (e) => {
      try {
        const report = JSON.parse((e as MessageEvent).data) as RoastReport;
        setProgress(100);
        setActiveIndex(STEPS.length);
        saveRecentAnalysis({
          username: report.username,
          score: report.totalScore,
          grade: report.tierGrade,
          verdict: report.verdictLabel,
          analyzedAt: report.generatedAt,
        });
        es.close();
        setTimeout(() => {
          router.replace(`/u/${encodeURIComponent(report.username)}`);
        }, 350);
      } catch {
        es.close();
      }
    });

    es.addEventListener("error", (e) => {
      es.close();
      const rawData = (e as MessageEvent).data;
      if (rawData) {
        try {
          const parsed = JSON.parse(rawData) as {
            code?: "NOT_FOUND" | "RATE_LIMIT" | "TOO_FEW_REPOS" | "API_ERROR";
            message?: string;
          };
          setErrorState({
            code: parsed.code || "API_ERROR",
            message: parsed.message || "Failed to analyze profile.",
          });
          return;
        } catch {
          // fall through
        }
      }
      setErrorState({
        code: "API_ERROR",
        message: "Connection interrupted while analyzing profile.",
      });
    });

    return () => {
      es.close();
    };
  }, [username, force, retryKey, router]);

  if (errorState) {
    return (
      <PageShell>
        <ErrorStateView
          code={errorState.code}
          username={username}
          message={errorState.message}
          onRetry={() => setRetryKey((k) => k + 1)}
        />
      </PageShell>
    );
  }

  const estSeconds = Math.max(1, Math.round(((100 - progress) / 100) * 12));

  return (
    <div className="min-h-screen bg-tertiary text-on-tertiary antialiased flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-tertiary">
        <div className="h-20 w-full px-margin-mobile md:px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <Link
              href="/"
              className="font-headline-sm text-headline-sm tracking-tight text-on-tertiary uppercase"
            >
              REPO<span className="text-secondary-container">ROAST</span>
            </Link>
            <span className="font-code-sm text-code-sm text-on-primary-container px-space-xs py-0.5 rounded bg-primary-container uppercase">
              LIVE_AI
            </span>
          </div>
          <Link
            href="/"
            className="group flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-primary-container text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors"
          >
            <span className="font-code-sm text-code-sm uppercase tracking-wider">
              ABORT
            </span>
            <span className="font-code-sm text-code-sm px-space-xs py-0.5 rounded bg-tertiary text-on-tertiary group-hover:bg-primary group-hover:text-secondary-container transition-colors">
              ESC
            </span>
          </Link>
        </div>
      </header>

      <main className="w-full min-h-screen pt-20 bg-tertiary flex flex-col justify-center px-margin-mobile md:px-margin">
        <div className="flex flex-col w-full items-center justify-center py-space-xl md:py-space-2xl relative overflow-hidden select-none">
          <div className="absolute w-[560px] h-[560px] rounded-full bg-secondary-container/5 blur-[120px] pointer-events-none -top-24 left-1/2 -translate-x-1/2" />
          <div className="absolute inset-0 bg-[radial-gradient(#1b1c1e_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

          <div className="relative z-10 w-full max-w-[620px] mx-auto flex flex-col items-center">
            {/* Target Pill */}
            <div className="inline-flex items-center gap-space-sm px-space-md py-1.5 rounded-full bg-primary-container shadow-xl mb-space-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
              </span>
              <span className="font-code-sm text-code-sm text-on-surface-variant font-medium tracking-wide">
                TARGET:
              </span>
              <span className="font-code-sm text-code-sm text-on-primary font-medium">
                @{username}
              </span>
              <span className="font-code-sm text-code-sm text-on-primary-container px-1.5 py-0.5 rounded bg-tertiary-container ml-1">
                PUBLIC
              </span>
            </div>

            {/* Headline */}
            <div className="text-center mb-space-md">
              <h1 className="font-display-lg text-display-lg md:text-display-xl uppercase tracking-tighter text-on-tertiary leading-none m-0">
                ANALYZING
                <span className="text-secondary-container animate-pulse">...</span>
              </h1>
            </div>

            {/* Progress Percentage & Telemetry */}
            <div className="w-full flex items-baseline justify-between px-1 mb-space-xs">
              <div className="flex items-center gap-space-xs font-code-md text-code-md">
                <span className="text-secondary-container font-semibold text-code-lg">
                  {progress}%
                </span>
                <span className="text-on-primary-container">COMPLETED</span>
              </div>
              <div className="flex items-center gap-1.5 font-code-sm text-code-sm text-on-tertiary-container">
                <Clock className="w-3.5 h-3.5 text-on-primary-container" />
                <span>
                  EST.{" "}
                  <span className="text-on-primary font-medium">
                    {estSeconds}s
                  </span>{" "}
                  REMAINING
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full mb-space-xl">
              <ProgressBar
                value={progress}
                surface="dark"
                variant="lime"
                size="md"
                shimmer
              />
            </div>

            {/* Live Checklist */}
            <div className="w-full bg-primary-container rounded-[20px] p-space-md md:p-space-lg flex flex-col gap-space-md shadow-2xl">
              {STEPS.map((step, idx) => {
                const isDone = idx < activeIndex;
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={step.id}
                    className={`flex items-center justify-between py-1 transition-all ${
                      !isDone && !isActive ? "opacity-40" : ""
                    }`}
                  >
                    <div className="flex items-center gap-space-md min-w-0">
                      {isDone ? (
                        <div className="w-7 h-7 rounded-full bg-secondary-container/15 flex items-center justify-center shrink-0 text-secondary-container">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      ) : isActive ? (
                        <div className="w-7 h-7 rounded-full bg-tertiary flex items-center justify-center shrink-0">
                          <Loader2 className="w-4 h-4 text-secondary-container animate-spin" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-tertiary-container flex items-center justify-center shrink-0">
                          <div className="w-2.5 h-2.5 rounded-full bg-on-tertiary-fixed-variant" />
                        </div>
                      )}
                      <div className="flex items-center gap-2 truncate">
                        <span
                          className={`font-body-md text-body-md truncate ${
                            isDone || isActive
                              ? "text-on-primary font-medium"
                              : "text-on-tertiary-container"
                          }`}
                        >
                          {step.label}
                        </span>
                        {step.id === "repos" && repoDetail && (
                          <span className="hidden sm:inline font-code-sm text-code-sm px-1.5 py-0.5 rounded bg-tertiary-container text-on-primary-container">
                            {repoDetail}
                          </span>
                        )}
                      </div>
                    </div>
                    {isDone ? (
                      <span className="font-code-sm text-code-sm text-secondary-container shrink-0">
                        DONE
                      </span>
                    ) : isActive ? (
                      <span className="font-eyebrow text-eyebrow tracking-widest text-on-secondary-fixed bg-secondary-container px-2 py-0.5 rounded font-bold uppercase animate-pulse shrink-0">
                        ANALYZING
                      </span>
                    ) : (
                      <span className="font-code-sm text-code-sm text-on-tertiary-fixed-variant tracking-wider uppercase shrink-0">
                        QUEUED
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Rotating Tip Banner */}
            <div className="w-full mt-space-xl flex items-center justify-center">
              <div className="max-w-xl w-full px-space-md py-space-sm rounded-full bg-primary-container/80 flex items-center justify-center gap-space-sm">
                <Terminal className="w-4 h-4 text-secondary-container shrink-0" />
                <div className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider text-center">
                  {TIPS[tipIndex]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
