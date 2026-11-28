"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Copy, Trophy, BadgeCheck, AlertCircle } from "lucide-react";
import { parseGitHubUsername } from "@/lib/utils";
import type { CompareReport } from "@/types/roast";

export function CompareView({
  initialCompare,
  initialA = "alexdev",
  initialB = "elena-codes",
}: {
  initialCompare: CompareReport | null;
  initialA?: string;
  initialB?: string;
}) {
  const router = useRouter();
  const [userA, setUserA] = useState(initialA);
  const [userB, setUserB] = useState(initialB);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedA = parseGitHubUsername(userA);
    const parsedB = parseGitHubUsername(userB);
    if (!parsedA.valid) {
      setError(`Contender 1: ${parsedA.error}`);
      return;
    }
    if (!parsedB.valid) {
      setError(`Contender 2: ${parsedB.error}`);
      return;
    }
    setError(null);
    router.push(
      `/compare/${encodeURIComponent(parsedA.username)}/${encodeURIComponent(
        parsedB.username
      )}`
    );
  };

  const handleCopyBattleLink = async () => {
    const url =
      typeof window !== "undefined" ? window.location.href : "";
    if (!url) return;
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO / BATTLE INPUT */}
      <section className="w-full bg-surface pt-space-xl lg:pt-space-2xl pb-space-2xl px-gutter-mobile lg:px-margin border-b border-surface-variant relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundSize: "32px 32px",
            backgroundImage: "radial-gradient(circle, #08090B 1px, transparent 1px)",
          }}
        />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-space-xs px-3.5 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/40 mb-space-md">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-primary">
              HEAD-TO-HEAD AUDIT // REPO DUEL
            </span>
          </div>

          <h1 className="font-display-xl-mobile lg:font-display-xl text-display-xl-mobile lg:text-display-xl uppercase tracking-tight text-primary mt-space-xs leading-none">
            DEV ROAST BATTLE<span className="text-secondary-container">.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-space-md leading-relaxed">
            Pit two GitHub profiles against each other. Category-by-category
            telemetry, README audit scores, and AI verdicts to crown the
            winner.
          </p>

          {/* Dual Input Card */}
          <div className="w-full max-w-4xl mt-space-2xl bg-surface-container-lowest p-space-md lg:p-space-lg rounded-[24px] border border-surface-variant shadow-[4px_4px_0px_#08090B]">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col lg:flex-row items-center justify-between gap-space-md"
              noValidate
            >
              <div className="relative w-full flex-1 flex items-center bg-surface-container-low rounded-full border border-primary px-4 h-16 focus-within:ring-2 focus-within:ring-secondary-container focus-within:bg-surface-container-lowest">
                <span className="font-code-md text-code-md text-outline font-medium select-none pr-1">
                  github.com/
                </span>
                <input
                  aria-label="First GitHub username"
                  type="text"
                  value={userA}
                  onChange={(e) => {
                    setUserA(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full bg-transparent font-code-lg text-code-lg text-primary focus:outline-none placeholder-outline"
                  placeholder="alexdev"
                />
              </div>

              <div className="shrink-0 relative flex items-center justify-center -my-2 lg:my-0">
                <div className="w-14 h-14 rounded-full bg-secondary-container border border-primary flex items-center justify-center shadow-[2px_2px_0px_#08090B] z-10">
                  <span className="font-headline-sm text-headline-sm tracking-tight text-primary leading-none">
                    VS
                  </span>
                </div>
              </div>

              <div className="relative w-full flex-1 flex items-center bg-surface-container-low rounded-full border border-primary px-4 h-16 focus-within:ring-2 focus-within:ring-secondary-container focus-within:bg-surface-container-lowest">
                <span className="font-code-md text-code-md text-outline font-medium select-none pr-1">
                  github.com/
                </span>
                <input
                  aria-label="Second GitHub username"
                  type="text"
                  value={userB}
                  onChange={(e) => {
                    setUserB(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full bg-transparent font-code-lg text-code-lg text-primary focus:outline-none placeholder-outline"
                  placeholder="elena-codes"
                />
              </div>

              <button
                type="submit"
                className="w-full lg:w-auto h-16 px-8 rounded-full bg-primary hover:bg-secondary-container text-surface hover:text-primary transition-all duration-200 flex items-center justify-center gap-3 shrink-0 shadow-[3px_3px_0px_#546500] group cursor-pointer"
              >
                <span className="font-label-md text-label-md uppercase tracking-wider font-bold">
                  COMPARE REPOS
                </span>
                <span className="font-headline-sm text-secondary-container group-hover:text-primary transition-colors leading-none">
                  →
                </span>
              </button>
            </form>

            {error && (
              <div
                role="alert"
                className="mt-3 flex items-center justify-center gap-1.5 font-code-sm text-code-sm text-error"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <div className="mt-space-md pt-space-sm border-t border-surface-variant flex flex-wrap items-center justify-between text-on-surface-variant font-code-sm text-code-sm gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span>100% PUBLIC TELEMETRY</span>
              </div>
              <div className="flex items-center gap-3 font-medium">
                <span>Quick fill:</span>
                <Link
                  href="/compare/torvalds/alexdev"
                  className="text-primary hover:underline"
                >
                  torvalds vs alexdev
                </Link>
                <span className="text-outline">•</span>
                <Link
                  href="/compare/alexdev/elena-codes"
                  className="text-primary hover:underline"
                >
                  alexdev vs elena-codes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {initialCompare && (
        <>
          {/* MATCHUP OVERVIEW */}
          <section className="w-full bg-surface-container-low py-space-2xl px-gutter-mobile lg:px-margin border-b border-surface-variant">
            <div className="max-w-[1440px] mx-auto">
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between pb-space-lg gap-space-md">
                <div>
                  <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-secondary font-bold">
                    MATCHUP CARD // LIVE VERDICT
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary uppercase mt-1">
                    THE TALE OF THE COMMITS
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBattleLink}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-outline-variant font-code-sm text-code-sm hover:border-primary transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-secondary" />
                      <span>Copied Shareable URL!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-secondary" />
                      <span>Copy Shareable Battle Link</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
                {/* Contender A */}
                <ContenderCard
                  report={initialCompare.a}
                  isWinner={initialCompare.winner === "a"}
                />

                {/* Center Advantage Pillar */}
                <div className="lg:col-span-2 flex flex-col items-center justify-center py-6 px-4 bg-surface rounded-[24px] border border-surface-variant shadow-sm">
                  <div className="w-full flex flex-col items-center text-center space-y-space-md">
                    <div className="w-12 h-12 rounded-full bg-secondary-container/20 border border-secondary flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-outline block">
                        POINT SPREAD
                      </span>
                      <div className="font-headline-lg text-headline-lg text-primary leading-tight mt-1">
                        {initialCompare.pointSpread === 0
                          ? "TIE"
                          : `+${initialCompare.pointSpread} PTS`}
                      </div>
                      <span className="font-code-sm text-code-sm text-secondary font-bold block mt-1 uppercase">
                        {initialCompare.winner === "tie"
                          ? "DEAD HEAT"
                          : `ADVANTAGE @${
                              initialCompare.winner === "a"
                                ? initialCompare.a.username
                                : initialCompare.b.username
                            }`}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {initialCompare.aiSummary}
                    </p>
                  </div>
                </div>

                {/* Contender B */}
                <ContenderCard
                  report={initialCompare.b}
                  isWinner={initialCompare.winner === "b"}
                />
              </div>
            </div>
          </section>

          {/* CATEGORY BREAKDOWN */}
          <section className="w-full bg-surface py-space-3xl px-gutter-mobile lg:px-margin">
            <div className="max-w-[1440px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between pb-space-xl border-b border-surface-variant gap-space-md">
                <div>
                  <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-secondary font-bold">
                    DEEP INSPECTION MATRIX
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary uppercase mt-1">
                    HEAD-TO-HEAD BREAKDOWN
                  </h2>
                </div>
                <div className="flex items-center gap-space-md p-3 bg-surface-container rounded-xl border border-surface-variant">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-primary" />
                    <span className="font-code-sm text-code-sm text-primary font-bold">
                      @{initialCompare.a.username}
                    </span>
                  </div>
                  <span className="text-outline">vs</span>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-secondary-container border border-secondary" />
                    <span className="font-code-sm text-code-sm text-primary font-bold">
                      @{initialCompare.b.username}
                    </span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-surface-variant">
                {initialCompare.a.categories.map((catA, idx) => {
                  const catB = initialCompare.b.categories.find(
                    (c) => c.key === catA.key
                  )!;
                  const meta = initialCompare.categoryWinners[catA.key];
                  return (
                    <div
                      key={catA.key}
                      className="py-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-md items-center"
                    >
                      <div className="lg:col-span-4 space-y-1">
                        <span className="font-code-sm text-code-sm text-secondary font-semibold">
                          0{idx + 1} {"//"} {catA.weight}% WEIGHT
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-primary uppercase">
                          {catA.label}
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {catA.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-5 space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between font-code-sm text-code-sm font-medium">
                            <span
                              className={
                                meta.winner === "a"
                                  ? "text-primary font-bold"
                                  : "text-on-surface-variant"
                              }
                            >
                              @{initialCompare.a.username}
                              {meta.winner === "a" ? " (WINNER)" : ""}
                            </span>
                            <span className="text-primary font-bold">
                              {catA.score} / 100
                            </span>
                          </div>
                          <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-700"
                              style={{ width: `${catA.score}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between font-code-sm text-code-sm font-medium">
                            <span
                              className={
                                meta.winner === "b"
                                  ? "text-secondary font-bold"
                                  : "text-on-surface-variant"
                              }
                            >
                              @{initialCompare.b.username}
                              {meta.winner === "b" ? " (WINNER)" : ""}
                            </span>
                            <span className="text-primary font-bold">
                              {catB.score} / 100
                            </span>
                          </div>
                          <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden">
                            <div
                              className="h-full bg-secondary-container rounded-full border border-secondary transition-all duration-700"
                              style={{ width: `${catB.score}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-3 bg-surface-container p-4 rounded-xl border border-surface-variant">
                        <div className="inline-flex items-center gap-1.5 text-primary font-label-md text-[13px] uppercase font-bold mb-1">
                          <BadgeCheck className="w-4 h-4 text-secondary" />
                          <span>
                            {meta.winner === "tie"
                              ? "TIE"
                              : `WINNER: @${
                                  meta.winner === "a"
                                    ? initialCompare.a.username
                                    : initialCompare.b.username
                                } (+${meta.diff})`}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface leading-snug">
                          {meta.reason}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function ContenderCard({
  report,
  isWinner,
}: {
  report: CompareReport["a"];
  isWinner: boolean;
}) {
  return (
    <div
      className={`lg:col-span-5 bg-[#08090B] text-[#FAF8F3] p-space-lg lg:p-space-xl rounded-[24px] flex flex-col justify-between relative transition-all ${
        isWinner
          ? "border-2 border-secondary-container shadow-[4px_4px_0px_#CDF22A]"
          : "border border-[#24262B] shadow-[4px_4px_0px_#08090B]"
      }`}
    >
      {isWinner && (
        <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-secondary-container text-primary font-headline-sm text-[14px] uppercase tracking-wider font-bold shadow-[2px_2px_0px_#08090B]">
          👑 OVERALL DUEL WINNER
        </div>
      )}

      <div className="space-y-space-md">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-space-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={report.profile.avatarUrl}
              alt={report.username}
              className={`w-16 h-16 rounded-full object-cover border-2 ${
                isWinner ? "border-secondary-container" : "border-[#24262B]"
              }`}
            />
            <div>
              <h3 className="font-headline-sm text-headline-sm text-[#FAF8F3] uppercase tracking-wide">
                {report.profile.name || report.username}
              </h3>
              <Link
                href={`/u/${encodeURIComponent(report.username)}`}
                className="font-code-md text-code-md text-secondary-container hover:underline block"
              >
                @{report.username}
              </Link>
            </div>
          </div>

          <div
            className={`inline-flex flex-col items-center justify-center min-w-[76px] h-[76px] px-3 rounded-2xl ${
              isWinner
                ? "bg-secondary-container text-primary"
                : "bg-[#1B1C1E] border border-[#24262B] text-secondary-container"
            }`}
          >
            <span className="font-headline-lg text-headline-lg leading-none">
              {report.totalScore}
            </span>
            <span className="font-eyebrow text-[10px] uppercase tracking-widest mt-0.5 opacity-80">
              SCORE
            </span>
          </div>
        </div>

        <div className="pt-space-xs">
          <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-[#84847F] block">
            AI Classification
          </span>
          <div className="font-headline-md text-headline-md text-[#FAF8F3] uppercase tracking-tight mt-1">
            {report.verdictLabel}
          </div>
        </div>

        <p className="font-body-md text-body-md text-[#FAF8F3]/80 leading-relaxed">
          &ldquo;{report.ai.roastLine}&rdquo;
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <span className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] font-code-sm text-code-sm text-[#FAF8F3]">
            {report.ai.archetype}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] font-code-sm text-code-sm text-secondary-container">
            {report.languages[0]?.name || "Polyglot"}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] font-code-sm text-code-sm text-[#FAF8F3]">
            {report.profile.publicRepos} Public Repos
          </span>
        </div>
      </div>

      <div className="pt-space-lg mt-space-lg border-t border-[#24262B] grid grid-cols-3 gap-2 text-center">
        <div>
          <span className="font-eyebrow text-[10px] text-[#84847F] uppercase block">
            FOLLOWERS
          </span>
          <span className="font-code-lg text-code-lg text-[#FAF8F3] font-bold">
            {report.profile.followers.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="font-eyebrow text-[10px] text-[#84847F] uppercase block">
            STREAK
          </span>
          <span className="font-code-lg text-code-lg text-secondary-container font-bold">
            {report.calendar.currentStreak} Days
          </span>
        </div>
        <div>
          <span className="font-eyebrow text-[10px] text-[#84847F] uppercase block">
            GRADE
          </span>
          <span className="font-code-lg text-code-lg text-[#FAF8F3] font-bold">
            {report.tierGrade}
          </span>
        </div>
      </div>
    </div>
  );
}
