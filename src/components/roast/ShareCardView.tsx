"use client";

import React, { useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, Check, Copy, Download, Image as ImageIcon } from "lucide-react";
import type { RoastReport } from "@/types/roast";

type CardTheme = "midnight" | "ivory" | "lime";

export function ShareCardView({ report }: { report: RoastReport }) {
  const [theme, setTheme] = useState<CardTheme>("midnight");
  const [showMetrics, setShowMetrics] = useState(true);
  const [showStack, setShowStack] = useState(true);
  const [showQuote, setShowQuote] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const [origin, setOrigin] = useState(
    process.env.NEXT_PUBLIC_APP_URL || "https://reporoast.dev"
  );

  React.useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const shareUrl = `${origin}/u/${encodeURIComponent(report.username)}`;
  const ogUrl = `/api/og/${encodeURIComponent(report.username)}?theme=${theme}`;
  const markdownBadge = `[![RepoRoast Score](${origin}/api/og/${encodeURIComponent(
    report.username
  )})](${shareUrl})`;

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    shareUrl
  )}`;
  const tweetText = `Just got roasted by RepoRoast. Scored ${report.totalScore}/100 (${report.verdictLabel})! Check yours:`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    tweetText
  )}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = async () => {
    await navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyMd = async () => {
    await navigator.clipboard?.writeText(markdownBadge);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleDownloadPng = async () => {
    const res = await fetch(ogUrl);
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporoast-${report.username}-${theme}.png`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cardBg =
    theme === "lime"
      ? "bg-[#CDF22B] text-[#08090B] border-primary"
      : theme === "ivory"
      ? "bg-[#FAF8F3] text-[#08090B] border-border-ivory"
      : "bg-[#08090B] text-[#FAF8F3] border-[#24262B]";

  const mutedText =
    theme === "lime"
      ? "text-[#3E4C00]"
      : theme === "ivory"
      ? "text-[#45474A]"
      : "text-[#84847F]";

  const scoreBoxClass =
    theme === "lime"
      ? "bg-[#08090B] text-[#CDF22B]"
      : "bg-[#CDF22B] text-[#08090B]";

  const trackBg =
    theme === "midnight" ? "bg-[#1B1C1E]" : "bg-[#08090B]/10";

  const fillBg =
    theme === "lime" ? "bg-[#08090B]" : "bg-[#CDF22B]";

  return (
    <div className="max-w-[1440px] mx-auto w-full px-gutter-mobile lg:px-margin py-space-xl">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-lg border-b border-surface-variant pb-space-sm">
        <div className="flex items-center gap-space-xs font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">
          <Link
            href={`/u/${encodeURIComponent(report.username)}`}
            className="hover:text-primary transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="text-outline-variant">/</span>
          <span className="font-code-md text-code-md text-on-surface font-semibold lowercase">
            {report.username}
          </span>
          <span className="text-outline-variant">/</span>
          <span className="text-primary font-bold">Share Card</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container font-code-sm text-code-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full bg-secondary-container" />
          AUDIT STAMP: #{report.id}
        </span>
      </div>

      {/* Header */}
      <div className="mb-space-2xl">
        <span className="font-eyebrow text-eyebrow uppercase tracking-widest text-secondary bg-secondary-container/30 px-2 py-0.5 rounded inline-block mb-space-xs">
          SOCIAL EXPORT SUITE
        </span>
        <h1 className="font-headline-lg lg:font-display-lg text-headline-lg lg:text-display-lg uppercase tracking-tight text-primary leading-none">
          FLEX YOUR REPO SCORE.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl">
          High-res 1200×630 OpenGraph assets generated for LinkedIn, X, and
          GitHub READMEs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-start">
        {/* LEFT: Live Card Preview + Theme Switcher + LinkedIn Mockup */}
        <div className="lg:col-span-8 flex flex-col space-y-space-xl">
          <div className="relative w-full rounded-2xl p-2 sm:p-4 bg-surface-container shadow-[4px_4px_0px_#08090B]">
            <div className="flex items-center justify-between pb-2 px-2 text-on-surface-variant font-code-sm text-code-sm">
              <span>OG EXPORT CANVAS • 1200 × 630 PX (1.91:1)</span>
              <span className="bg-surface-container-highest px-2 py-0.5 rounded text-[11px] font-semibold uppercase">
                2X RETINA READY
              </span>
            </div>

            {/* Live Score Card */}
            <div
              className={`relative w-full aspect-[1200/630] rounded-xl overflow-hidden p-5 sm:p-8 lg:p-10 flex flex-col justify-between select-none border transition-colors duration-300 ${cardBg}`}
            >
              {/* Top Header */}
              <div className="flex items-start justify-between gap-space-md">
                <div className="flex items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={report.profile.avatarUrl}
                    alt={report.username}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border-2 border-[#CDF22B]"
                  />
                  <div>
                    <div className="font-headline-sm text-headline-sm uppercase tracking-tight leading-none">
                      {report.profile.name || report.username}
                    </div>
                    <div className={`font-code-sm text-code-sm mt-1 ${mutedText}`}>
                      @{report.username} • github.com/{report.username}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline-sm text-headline-sm tracking-tight uppercase">
                    REPOROAST
                    <span className="inline-block w-2 h-2 rounded-full bg-[#CDF22B] ml-1" />
                  </div>
                  <div className={`font-code-sm text-[11px] ${mutedText}`}>
                    AUDIT ID: #{report.id}
                  </div>
                </div>
              </div>

              {/* Center Score + Verdict */}
              <div className="grid grid-cols-12 gap-4 lg:gap-6 items-center my-auto py-2">
                <div className="col-span-4 sm:col-span-3 flex flex-col items-start">
                  <div
                    className={`w-20 h-20 sm:w-28 sm:h-28 rounded-2xl flex flex-col items-center justify-center ${scoreBoxClass}`}
                  >
                    <span className="font-display-lg text-[44px] sm:text-display-lg leading-none">
                      {report.totalScore}
                    </span>
                    <span className="font-eyebrow text-[9px] sm:text-eyebrow tracking-widest uppercase font-bold mt-1">
                      TIER {report.tierGrade}
                    </span>
                  </div>
                </div>

                <div className="col-span-8 sm:col-span-9 flex flex-col justify-center">
                  <span className="font-eyebrow text-eyebrow uppercase tracking-widest mb-1">
                    DIAGNOSTIC VERDICT • TOP {report.percentile}%
                  </span>
                  <div className="font-headline-md sm:font-headline-lg text-headline-md sm:text-headline-lg uppercase tracking-tight leading-none mb-2">
                    &ldquo;{report.verdictLabel}.&rdquo;
                  </div>
                  {showQuote && (
                    <p
                      className={`font-body-sm sm:font-body-md text-body-sm sm:text-body-md leading-snug line-clamp-2 max-w-xl ${mutedText}`}
                    >
                      {report.ai.roastLine}
                    </p>
                  )}
                </div>
              </div>

              {/* Metric Bars */}
              {showMetrics && (
                <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-2 pb-1">
                  {report.categories.slice(0, 3).map((cat) => (
                    <div key={cat.key}>
                      <div className="flex justify-between items-baseline mb-1">
                        <span
                          className={`font-eyebrow text-[10px] tracking-wider uppercase ${mutedText}`}
                        >
                          {cat.label}
                        </span>
                        <span className="font-code-sm text-code-sm font-bold">
                          {cat.score}/100
                        </span>
                      </div>
                      <div className={`w-full h-2 rounded-full overflow-hidden ${trackBg}`}>
                        <div
                          className={`h-full rounded-full ${fillBg}`}
                          style={{ width: `${cat.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Stack */}
              {showStack && (
                <div className="flex items-center justify-between pt-2 border-t border-current/15 text-xs font-code-sm">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[11px] uppercase mr-1 ${mutedText}`}>
                      Stack:
                    </span>
                    {report.languages.slice(0, 3).map((lang) => (
                      <span
                        key={lang.name}
                        className="px-2 py-0.5 rounded-full border border-current/20 text-[11px]"
                      >
                        {lang.name} {lang.percentage}%
                      </span>
                    ))}
                  </div>
                  <span className="hidden sm:inline font-medium">
                    reporoast.dev/u/{report.username}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Theme & Visibility Controls */}
          <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-2xl border border-surface-variant flex flex-col gap-space-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <div>
                <span className="block font-eyebrow text-eyebrow uppercase text-on-surface-variant mb-2">
                  CARD THEME
                </span>
                <div className="flex items-center gap-2">
                  {(
                    [
                      { id: "midnight", label: "Midnight", dot: "bg-[#08090B]" },
                      { id: "ivory", label: "Ivory", dot: "bg-[#FAF8F3]" },
                      { id: "lime", label: "Neon Lime", dot: "bg-[#CDF22B]" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-label-md uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                        theme === t.id
                          ? "bg-primary text-on-primary ring-2 ring-primary"
                          : "bg-surface-container text-on-surface hover:bg-surface-variant"
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full border border-outline ${t.dot}`}
                      />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-label-md uppercase text-on-surface-variant">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showMetrics}
                    onChange={(e) => setShowMetrics(e.target.checked)}
                    className="accent-primary"
                  />
                  <span>Metric Bars</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showStack}
                    onChange={(e) => setShowStack(e.target.checked)}
                    className="accent-primary"
                  />
                  <span>Top Languages</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showQuote}
                    onChange={(e) => setShowQuote(e.target.checked)}
                    className="accent-primary"
                  />
                  <span>Roast Snippet</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Share & Export */}
        <div className="lg:col-span-4 flex flex-col space-y-space-lg lg:sticky lg:top-24">
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-variant p-space-lg shadow-[4px_4px_0px_#08090B]">
            <div className="flex items-center justify-between mb-space-md pb-space-sm border-b border-surface-variant">
              <h2 className="font-headline-sm text-headline-sm uppercase text-primary tracking-tight">
                SHARE &amp; EXPORT
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-primary font-code-sm text-[11px] font-bold">
                ONE-CLICK
              </span>
            </div>

            <div className="flex flex-col gap-2.5 mb-space-lg">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#08090B] text-[#FAF8F3] font-label-md text-label-md uppercase tracking-wider hover:bg-secondary-container hover:text-primary transition-all duration-200 shadow-sm"
              >
                Share on LinkedIn →
              </a>
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-all duration-200"
              >
                Post on X (Twitter)
              </a>
            </div>

            <div className="space-y-2 mb-space-lg">
              <span className="block font-eyebrow text-eyebrow uppercase text-on-surface-variant mb-1">
                FILE DOWNLOAD
              </span>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-variant text-on-surface font-code-sm text-code-sm transition-colors text-left cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span>Download PNG (1200×630)</span>
                </span>
                <Download className="w-4 h-4 text-secondary" />
              </button>
            </div>

            {/* Copy Public Link */}
            <div className="mb-space-lg">
              <span className="block font-eyebrow text-eyebrow uppercase text-on-surface-variant mb-1">
                PUBLIC AUDIT LINK
              </span>
              <div className="relative flex items-center">
                <input
                  readOnly
                  value={shareUrl}
                  aria-label="Public audit URL"
                  className="w-full pr-20 pl-3 py-2.5 rounded-xl bg-surface-container border border-surface-variant font-code-sm text-xs text-on-surface"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="absolute right-1.5 px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider hover:bg-secondary-container hover:text-primary transition-all cursor-pointer"
                >
                  {copiedLink ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Markdown Embed */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant">
                  GITHUB README EMBED
                </span>
                <span className="font-code-sm text-[11px] text-secondary">
                  MARKDOWN
                </span>
              </div>
              <div className="relative bg-[#08090B] rounded-xl p-3 text-[#FAF8F3] border border-[#24262B]">
                <pre className="font-code-sm text-[11px] text-[#84847F] overflow-x-auto whitespace-pre-wrap break-all pr-10">
                  <code>{markdownBadge}</code>
                </pre>
                <button
                  type="button"
                  onClick={handleCopyMd}
                  aria-label="Copy markdown snippet"
                  className="absolute top-2.5 right-2 p-1.5 rounded-lg bg-[#1B1C1E] text-[#CDF22B] hover:bg-[#CDF22B] hover:text-[#08090B] transition-colors cursor-pointer"
                >
                  {copiedMd ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-variant p-space-md flex items-center gap-space-md">
            <div className="p-2 bg-surface-container rounded-xl shrink-0">
              <QRCodeSVG
                value={shareUrl}
                size={64}
                bgColor="#F0EEE9"
                fgColor="#08090B"
              />
            </div>
            <div>
              <div className="font-headline-sm text-[18px] uppercase text-primary">
                SCAN TO VIEW ROAST
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Add this QR code to your resume or portfolio footer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
