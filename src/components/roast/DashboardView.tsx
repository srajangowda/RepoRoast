"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Download,
  FolderGit2,
  RefreshCw,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  AlertTriangle,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { ScoreBadge, GradePill } from "@/components/ui/ScoreBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ContributionHeatmap } from "@/components/roast/ContributionHeatmap";
import { saveRecentAnalysis } from "@/components/roast/RecentAnalysesStrip";
import type { RoastReport } from "@/types/roast";

export function DashboardView({ report }: { report: RoastReport }) {
  useEffect(() => {
    saveRecentAnalysis({
      username: report.username,
      score: report.totalScore,
      grade: report.tierGrade,
      verdict: report.verdictLabel,
      analyzedAt: report.generatedAt,
    });
  }, [report]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporoast-${report.username}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-xl flex flex-col gap-space-2xl pb-24 md:pb-space-2xl">
      {/* 1. Breadcrumb / Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm border-b border-border-ivory">
        <div className="flex items-center gap-space-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary-container" />
          </span>
          <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-on-surface">
            DIAGNOSTIC REPORT • {report.isDemo ? "DEMO MODE" : "LIVE AUDIT"}
          </span>
          <span className="text-outline-variant font-code-sm text-code-sm">/</span>
          <span className="font-code-sm text-code-sm text-on-surface-variant">
            ID: #{report.id}
          </span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="font-code-sm text-code-sm text-on-surface-variant flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            PUBLIC DATA ONLY
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-high font-code-sm text-[11px] text-on-surface font-semibold tracking-wider uppercase">
            V2.4 ENGINE
          </span>
        </div>
      </div>

      {/* 2. Profile Header Card */}
      <div className="w-full rounded-[20px] bg-surface-container-lowest border border-border-ivory p-space-lg lg:p-space-xl transition-all duration-300 hover:shadow-[4px_4px_0px_#08090B]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-lg">
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={report.profile.avatarUrl}
                alt={`${report.username} avatar`}
                className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl object-cover border-2 border-primary"
              />
              <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-secondary-container text-primary font-code-sm text-[11px] font-bold shadow-[2px_2px_0px_#08090B]">
                {report.tierGrade}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-space-sm">
                <h2 className="font-headline-sm text-headline-sm uppercase text-primary tracking-tight">
                  {report.profile.name || report.username}
                </h2>
                <a
                  href={report.profile.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-code-md text-code-md text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-md hover:text-primary"
                >
                  @{report.username}
                </a>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary text-secondary-container font-label-md text-[11px] uppercase tracking-wider">
                  {report.ai.archetype}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface max-w-2xl mt-1 leading-relaxed">
                {report.profile.bio || "No public bio set on GitHub."}
              </p>
              <div className="flex flex-wrap items-center gap-x-space-lg gap-y-2 mt-2 pt-2 border-t border-border-ivory/60">
                <div className="flex items-center gap-1.5 font-code-sm text-code-sm text-on-surface">
                  <FolderGit2 className="w-4 h-4 text-on-surface-variant" />
                  <span className="font-bold text-primary">
                    {report.profile.publicRepos}
                  </span>{" "}
                  Public Repos
                </div>
                <div className="flex items-center gap-1.5 font-code-sm text-code-sm text-on-surface">
                  <Users className="w-4 h-4 text-on-surface-variant" />
                  <span className="font-bold text-primary">
                    {report.profile.followers.toLocaleString()}
                  </span>{" "}
                  Followers
                </div>
                <div className="flex items-center gap-1.5 font-code-sm text-code-sm text-on-surface">
                  <UserPlus className="w-4 h-4 text-on-surface-variant" />
                  <span className="font-bold text-primary">
                    {report.profile.following.toLocaleString()}
                  </span>{" "}
                  Following
                </div>
                <div className="flex items-center gap-1.5 font-code-sm text-code-sm text-primary">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <span className="px-2 py-0.5 rounded bg-secondary-container font-bold text-[11px] tracking-wide uppercase text-primary">
                    Top {report.percentile}% Global
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right CTA cluster */}
          <div className="flex flex-wrap lg:flex-col items-stretch justify-end gap-space-sm shrink-0 min-w-[210px]">
            <Link
              href={`/u/${encodeURIComponent(report.username)}/share`}
              className="flex-1 lg:flex-none inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-[#08090B] text-surface font-label-md text-label-md uppercase tracking-wider hover:bg-secondary-container hover:text-primary transition-all duration-200 shadow-[3px_3px_0px_#08090B] group"
            >
              <span>Share my card</span>
              <ArrowRight className="w-4 h-4 text-secondary-container group-hover:text-primary" />
            </Link>
            <Link
              href={`/analyze/${encodeURIComponent(report.username)}?force=1`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-primary bg-transparent text-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary hover:text-surface transition-colors duration-200"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Re-analyze</span>
            </Link>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-surface-container font-code-sm text-code-sm text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Hero Score & Verdict Banner */}
      <div className="w-full rounded-[24px] bg-[#08090B] text-[#FAF8F3] p-space-lg lg:p-space-2xl border border-[#24262B] relative overflow-hidden shadow-[4px_4px_0px_#CDF22B]">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-xl">
          <div className="flex items-center gap-space-lg shrink-0">
            <ScoreBadge score={report.totalScore} grade={report.tierGrade} />
            <div className="hidden sm:flex flex-col gap-2 font-code-sm text-code-sm text-[#84847F]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                <span>
                  VERDICT:{" "}
                  <strong className="text-[#FAF8F3]">
                    {report.verdictLabel.toUpperCase()}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                <span>
                  ARCHETYPE:{" "}
                  <strong className="text-[#FAF8F3]">
                    {report.ai.archetype.toUpperCase()}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                <span>
                  PEER GROUP:{" "}
                  <strong className="text-[#FAF8F3]">
                    TOP {report.percentile}%
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-space-md">
            <div className="space-y-1">
              <span className="font-eyebrow text-eyebrow uppercase tracking-[0.15em] text-secondary-container flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                EXECUTIVE VERDICT
              </span>
              <h1 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase tracking-tight text-[#FAF8F3] leading-[0.95]">
                {report.verdictLabel}
                <span className="text-secondary-container">.</span>
              </h1>
            </div>
            <p className="font-body-lg text-body-lg text-[#FAF8F3]/90 leading-relaxed max-w-2xl">
              {report.ai.roastLine}
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs font-code-sm text-code-sm text-[#84847F]">
              <span className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] text-secondary-container">
                REPOS SCANNED: {report.topRepos.length}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] text-[#FAF8F3]">
                COMMITS ANALYZED: {report.totalCommitsAnalyzed.toLocaleString()}
              </span>
              <Link
                href={`/compare?a=${encodeURIComponent(report.username)}`}
                className="px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] text-[#FAF8F3] hover:border-secondary-container transition-colors"
              >
                Compare vs another dev →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Category Score Breakdown (5 Cards Grid) */}
      <div className="flex flex-col space-y-space-md">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs pb-space-xs border-b border-border-ivory">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant">
              DIAGNOSTIC MATRIX
            </span>
            <h2 className="font-headline-md text-headline-md uppercase text-primary">
              Score Breakdown by Category
            </h2>
          </div>
          <span className="font-code-sm text-code-sm text-on-surface-variant">
            WEIGHTED DETERMINISTIC ENGINE (0–100)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {report.categories.map((cat) => (
            <div
              key={cat.key}
              className="flex flex-col justify-between p-space-lg rounded-[20px] bg-surface-container-lowest border border-border-ivory hover:border-primary transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-label-md text-[12px] uppercase tracking-wider text-on-surface-variant">
                    {cat.label} ({cat.weight}%)
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {cat.score}
                    <span className="text-xs font-code-sm text-on-surface-variant font-normal">
                      /100
                    </span>
                  </span>
                </div>
                <ProgressBar
                  value={cat.score}
                  surface="light"
                  variant={cat.score < 45 ? "error" : "lime"}
                  className="mb-space-md"
                />
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {cat.summary}
                </p>
              </div>
              <div className="mt-space-md pt-space-xs border-t border-border-ivory/60 flex items-center justify-between font-code-sm text-[12px]">
                <span className="text-on-surface font-medium">
                  {cat.metricLabel}
                </span>
                <span className="text-primary font-bold">
                  Grade {cat.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Strengths, Needs Work, Quick Wins */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
        {/* Strengths */}
        <div className="flex flex-col rounded-[20px] bg-surface-container-lowest border border-border-ivory p-space-lg lg:p-space-xl">
          <div className="flex items-center justify-between pb-space-sm border-b border-border-ivory mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F9E44]" />
              <span className="font-headline-sm text-headline-sm uppercase text-primary">
                STRENGTHS
              </span>
            </div>
            <span className="font-code-sm text-code-sm text-[#2F9E44] font-semibold bg-[#2F9E44]/10 px-2 py-0.5 rounded">
              {report.ai.strengths.length} HIGHLIGHTS
            </span>
          </div>
          <ul className="space-y-space-md">
            {report.ai.strengths.map((item) => (
              <li key={item.title} className="flex items-start gap-space-sm">
                <CheckCircle2 className="w-5 h-5 text-[#2F9E44] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-body-md text-body-md text-on-surface font-medium">
                    {item.title}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Needs Work */}
        <div className="flex flex-col rounded-[20px] bg-surface-container-lowest border border-border-ivory p-space-lg lg:p-space-xl">
          <div className="flex items-center justify-between pb-space-sm border-b border-border-ivory mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59F00]" />
              <span className="font-headline-sm text-headline-sm uppercase text-primary">
                NEEDS WORK
              </span>
            </div>
            <span className="font-code-sm text-code-sm text-[#B45309] font-semibold bg-[#F59F00]/10 px-2 py-0.5 rounded">
              {report.ai.weaknesses.length} ISSUES
            </span>
          </div>
          <ul className="space-y-space-md">
            {report.ai.weaknesses.map((item) => (
              <li key={item.title} className="flex items-start gap-space-sm">
                <AlertTriangle className="w-5 h-5 text-[#F59F00] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-body-md text-body-md text-on-surface font-medium">
                    {item.title}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Wins */}
        <div className="flex flex-col rounded-[20px] bg-[#08090B] text-[#FAF8F3] border border-[#24262B] p-space-lg lg:p-space-xl shadow-[4px_4px_0px_#CDF22B]">
          <div className="flex items-center justify-between pb-space-sm border-b border-[#24262B] mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
              <span className="font-headline-sm text-headline-sm uppercase text-[#FAF8F3]">
                QUICK WINS
              </span>
            </div>
            <span className="font-code-sm text-code-sm text-primary font-bold bg-secondary-container px-2 py-0.5 rounded">
              POTENTIAL: +
              {report.ai.quickWins.reduce((s, w) => s + w.estimatedPoints, 0)}{" "}
              PTS
            </span>
          </div>
          <div className="space-y-space-md">
            {report.ai.quickWins.map((win, idx) => (
              <div
                key={win.title}
                className="flex items-start justify-between gap-space-sm p-3 rounded-xl bg-[#1B1C1E] border border-[#24262B]"
              >
                <div className="flex items-start gap-3">
                  <span className="font-headline-sm text-headline-sm text-secondary-container leading-none">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-body-md text-body-md text-[#FAF8F3] font-medium leading-snug">
                      {win.title}
                    </p>
                    <p className="font-code-sm text-code-sm text-[#84847F] mt-1">
                      Target: {win.target}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 px-2 py-1 rounded bg-secondary-container text-primary font-code-sm font-bold text-[12px] whitespace-nowrap">
                  +{win.estimatedPoints} PTS
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Top Repositories Audit Table */}
      <div className="flex flex-col space-y-space-md">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs pb-space-xs border-b border-border-ivory">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant">
              DEEP CODEBASE INSPECTION
            </span>
            <h2 className="font-headline-md text-headline-md uppercase text-primary">
              Top Repositories Audit
            </h2>
          </div>
          <span className="font-code-sm text-code-sm text-on-surface-variant">
            CLICK ANY REPO FOR FULL README REVIEW
          </span>
        </div>

        <div className="w-full rounded-[20px] bg-surface-container-lowest border border-border-ivory overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-border-ivory bg-surface-container-low font-eyebrow text-[11px] uppercase tracking-wider text-on-surface-variant">
                <th className="py-4 px-space-lg">Repository Name</th>
                <th className="py-4 px-space-md">Primary Language</th>
                <th className="py-4 px-space-md">Popularity</th>
                <th className="py-4 px-space-md">README Grade</th>
                <th className="py-4 px-space-lg">Auditor Roast Notes</th>
                <th className="py-4 px-space-lg text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-ivory/70">
              {report.topRepos.map((repo) => (
                <tr
                  key={repo.name}
                  className="hover:bg-surface-container-low/50 transition-colors"
                >
                  <td className="py-4 px-space-lg font-code-md text-code-md font-semibold text-primary">
                    <div className="flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-on-surface-variant shrink-0" />
                      <span>{repo.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-space-md">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-[#08090B] font-code-sm text-[12px] font-medium">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {repo.language || "Multi"}
                    </span>
                  </td>
                  <td className="py-4 px-space-md font-code-sm text-code-sm text-on-surface font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#F59F00] text-[#F59F00]" />
                      {repo.stars.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 px-space-md">
                    <GradePill grade={repo.readmeGrade} />
                  </td>
                  <td className="py-4 px-space-lg font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                    {repo.roastNote}
                  </td>
                  <td className="py-4 px-space-lg text-right">
                    <Link
                      href={`/u/${encodeURIComponent(
                        report.username
                      )}/repo/${encodeURIComponent(repo.name)}`}
                      className="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors uppercase whitespace-nowrap"
                    >
                      <span>View Review</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7. Activity Heatmap & Language Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <ContributionHeatmap calendar={report.calendar} />

        <div className="lg:col-span-4 flex flex-col justify-between rounded-[20px] bg-surface-container-lowest border border-border-ivory p-space-lg lg:p-space-xl">
          <div>
            <div className="pb-space-sm border-b border-border-ivory mb-space-md">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant">
                TECH ECOSYSTEM
              </span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-primary">
                Language Distribution
              </h3>
            </div>

            <div className="w-full h-4 rounded-full bg-surface-container overflow-hidden flex mb-space-md shadow-inner">
              {report.languages.map((lang, idx) => (
                <div
                  key={lang.name}
                  className="h-full"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor:
                      idx === 0
                        ? "#000000"
                        : idx === 1
                        ? "#CDF22B"
                        : lang.color,
                  }}
                  title={`${lang.name} ${lang.percentage}%`}
                />
              ))}
            </div>

            <div className="space-y-space-sm">
              {report.languages.map((lang, idx) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low font-code-sm text-code-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor:
                          idx === 0
                            ? "#000000"
                            : idx === 1
                            ? "#CDF22B"
                            : lang.color,
                      }}
                    />
                    <span className="font-medium text-primary">
                      {lang.name}
                    </span>
                  </div>
                  <span className="font-bold text-primary">
                    {lang.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-space-md mt-space-md border-t border-border-ivory flex items-center justify-between">
            <span className="font-code-sm text-code-sm text-on-surface-variant">
              PRIMARY STACK:
            </span>
            <span className="font-headline-sm text-[20px] text-primary uppercase">
              {report.languages[0]?.name || "POLYGLOT"}
            </span>
          </div>
        </div>
      </div>

      {/* Final CTA Banner */}
      <div className="w-full rounded-[24px] bg-secondary-container p-space-lg lg:p-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-primary shadow-[4px_4px_0px_#08090B]">
        <div className="space-y-1">
          <span className="font-eyebrow text-eyebrow uppercase tracking-[0.14em] text-primary/80">
            SHARE YOUR DIAGNOSTIC
          </span>
          <h3 className="font-headline-lg text-headline-lg uppercase tracking-tight text-primary">
            READY TO FLEX YOUR SCORE CARD?
          </h3>
          <p className="font-body-md text-body-md text-primary/90 max-w-xl">
            Export a 1200×630 Open Graph card in Midnight, Ivory, or Neon Lime,
            or generate an improved README for your flagship repo.
          </p>
        </div>
        <div className="flex items-center gap-space-sm shrink-0 w-full md:w-auto">
          <Link
            href={`/u/${encodeURIComponent(report.username)}/share`}
            className="w-full md:w-auto text-center px-8 py-4 rounded-full bg-primary text-[#FAF8F3] font-label-md text-label-md uppercase tracking-wider hover:bg-[#FAF8F3] hover:text-primary transition-all duration-200 shadow-[3px_3px_0px_#FAF8F3]"
          >
            Open Share Studio →
          </Link>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#08090B]/95 backdrop-blur-md border-t border-[#24262B] p-3 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center font-headline-sm text-primary">
            {report.totalScore}
          </span>
          <div className="flex flex-col">
            <span className="font-code-sm text-[12px] text-[#FAF8F3] font-bold">
              @{report.username}
            </span>
            <span className="font-code-sm text-[10px] text-secondary-container uppercase">
              Grade {report.tierGrade}
            </span>
          </div>
        </div>
        <Link
          href={`/u/${encodeURIComponent(report.username)}/share`}
          className="px-5 py-2.5 rounded-full bg-secondary-container text-primary font-label-md text-[13px] uppercase tracking-wider font-bold"
        >
          Share Card →
        </Link>
      </div>
    </div>
  );
}
