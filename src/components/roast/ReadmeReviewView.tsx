"use client";

import React, { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  GitFork,
  Sparkles,
  Star,
  XCircle,
  Loader2,
} from "lucide-react";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import type { RepoAudit } from "@/types/roast";

export function ReadmeReviewView({
  username,
  repo,
}: {
  username: string;
  repo: RepoAudit;
}) {
  const [tab, setTab] = useState<"rendered" | "raw">("rendered");
  const [improvedMd, setImprovedMd] = useState<string | null>(null);
  const [loadingImprove, setLoadingImprove] = useState(false);
  const [copied, setCopied] = useState(false);

  const readmeText = repo.readmeContent || "";
  const byteSize = new TextEncoder().encode(readmeText).length;
  const lineCount = readmeText ? readmeText.split("\n").length : 0;
  const passedCount = repo.checklist.filter((c) => c.status === "pass").length;

  const handleGenerateImproved = async () => {
    setLoadingImprove(true);
    try {
      const res = await fetch("/api/readme/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoName: repo.name,
          description: repo.description,
          language: repo.language,
          currentReadme: repo.readmeContent,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { markdown: string };
        setImprovedMd(json.markdown);
      }
    } finally {
      setLoadingImprove(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb Bar */}
      <section className="w-full bg-surface-container-low border-b border-surface-container-highest">
        <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-sm flex flex-wrap items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-xs font-label-md text-label-md">
            <Link
              href={`/u/${encodeURIComponent(username)}`}
              className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="font-code-md text-code-md text-primary font-bold px-2 py-0.5 rounded bg-surface-container-highest">
              {repo.name}
            </span>
            {repo.language && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary text-secondary-container font-code-sm text-code-sm font-semibold">
                {repo.language}
              </span>
            )}
          </div>
          <span className="font-code-sm text-code-sm text-on-surface-variant">
            @{username}
          </span>
        </div>
      </section>

      {/* Repo Hero Header */}
      <section className="w-full bg-surface">
        <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin pt-space-lg pb-space-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg border-b border-surface-container-highest pb-space-lg">
            <div className="space-y-space-xs">
              <h1 className="font-headline-lg text-headline-lg uppercase tracking-tight text-primary">
                {repo.name}
              </h1>
              {repo.description && (
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                  {repo.description}
                </p>
              )}
              <div className="flex items-center gap-space-md flex-wrap font-code-sm text-code-sm text-on-surface-variant pt-1">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-primary" />
                  <strong className="text-primary font-medium">
                    {repo.stars.toLocaleString()}
                  </strong>{" "}
                  stars
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="w-4 h-4 text-primary" />
                  <strong className="text-primary font-medium">
                    {repo.forks.toLocaleString()}
                  </strong>{" "}
                  forks
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4 text-primary" />
                  <strong className="text-primary font-medium">
                    {repo.watchers.toLocaleString()}
                  </strong>{" "}
                  watching
                </span>
              </div>
            </div>

            <div className="flex items-center gap-space-sm shrink-0">
              <Button
                variant="outline"
                href={`/u/${encodeURIComponent(username)}`}
              >
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
              </Button>
              <Button
                variant="lime"
                onClick={handleGenerateImproved}
                disabled={loadingImprove}
              >
                {loadingImprove ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {loadingImprove ? "Generating..." : "Improve README"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="w-full bg-surface pb-space-3xl pt-space-md">
        <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* LEFT: README PREVIEW & IMPROVED GENERATOR */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            {/* File Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-surface-container-lowest border border-surface-container-highest rounded-xl p-3 px-space-md shadow-sm">
              <div className="flex items-center gap-space-sm">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-code-md text-code-md font-semibold text-primary">
                  README.md
                </span>
                <span className="font-code-sm text-code-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">
                  {(byteSize / 1024).toFixed(1)} KB
                </span>
                <span className="font-code-sm text-code-sm text-on-surface-variant">
                  {lineCount} lines
                </span>
              </div>
              <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setTab("rendered")}
                  className={`px-3 py-1 rounded font-label-md text-[12px] uppercase tracking-wider transition-all cursor-pointer ${
                    tab === "rendered"
                      ? "bg-surface-container-lowest text-primary shadow-sm font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Rendered
                </button>
                <button
                  type="button"
                  onClick={() => setTab("raw")}
                  className={`px-3 py-1 rounded font-label-md text-[12px] uppercase tracking-wider transition-all cursor-pointer ${
                    tab === "raw"
                      ? "bg-surface-container-lowest text-primary shadow-sm font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Raw Source
                </button>
              </div>
            </div>

            {/* Rendered or Raw README */}
            {tab === "rendered" ? (
              <div className="bg-surface-container-lowest border border-surface-container-highest rounded-2xl p-space-lg lg:p-space-xl shadow-sm prose prose-neutral max-w-none overflow-x-auto">
                {readmeText ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h1 className="font-headline-md text-headline-md text-primary mt-0 mb-4 pb-2 border-b border-border-ivory">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="font-headline-sm text-headline-sm text-primary mt-6 mb-3">
                          {children}
                        </h2>
                      ),
                      p: ({ children }) => (
                        <p className="font-body-md text-body-md text-on-surface-variant mb-4 leading-relaxed">
                          {children}
                        </p>
                      ),
                      pre: ({ children }) => (
                        <pre className="bg-primary text-surface rounded-xl p-space-md font-code-sm text-code-sm overflow-x-auto my-4">
                          {children}
                        </pre>
                      ),
                      code: ({ children }) => (
                        <code className="font-code-sm text-code-sm bg-surface-container px-1.5 py-0.5 rounded text-primary">
                          {children}
                        </code>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside space-y-1.5 mb-4 text-on-surface-variant">
                          {children}
                        </ul>
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-4 rounded-lg border border-border-ivory">
                          <table className="w-full text-left font-code-sm text-code-sm">
                            {children}
                          </table>
                        </div>
                      ),
                      th: ({ children }) => (
                        <th className="p-2.5 bg-surface-container font-semibold text-primary">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="p-2.5 border-t border-border-ivory">
                          {children}
                        </td>
                      ),
                    }}
                  >
                    {readmeText}
                  </ReactMarkdown>
                ) : (
                  <div className="text-center py-space-xl space-y-2">
                    <p className="font-headline-sm text-headline-sm uppercase text-primary">
                      No README.md Found
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Click &ldquo;Improve README&rdquo; above to generate a
                      complete, recruiter-ready template for {repo.name}.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-primary text-surface rounded-2xl p-space-lg font-code-sm text-code-sm overflow-x-auto border border-primary-container leading-relaxed">
                <pre className="whitespace-pre-wrap break-words">
                  <code>{readmeText || "// Empty README.md"}</code>
                </pre>
              </div>
            )}

            {/* AI Improved README Output */}
            {improvedMd && (
              <div className="rounded-2xl bg-[#08090B] text-[#FAF8F3] border border-[#24262B] p-space-lg space-y-space-md shadow-[4px_4px_0px_#CDF22B]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-space-sm border-b border-[#24262B]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-secondary-container" />
                    <span className="font-headline-sm text-headline-sm uppercase text-[#FAF8F3]">
                      AI-IMPROVED README.MD
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(improvedMd)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-secondary-container text-primary font-label-md text-[12px] uppercase font-bold cursor-pointer hover:opacity-90"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied Markdown!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Markdown
                      </>
                    )}
                  </button>
                </div>
                <pre className="font-code-sm text-code-sm text-[#FAF8F3]/90 whitespace-pre-wrap break-words bg-[#1B1C1E] p-space-md rounded-xl border border-[#24262B] max-h-[420px] overflow-y-auto">
                  <code>{improvedMd}</code>
                </pre>
              </div>
            )}
          </div>

          {/* RIGHT: STICKY AUDIT PANEL */}
          <aside className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-24">
            {/* Grade Card */}
            <div className="bg-primary text-surface rounded-2xl p-space-lg border border-[#24262B] space-y-space-md shadow-[4px_4px_0px_#000000]">
              <div className="flex items-center justify-between">
                <span className="font-eyebrow text-eyebrow uppercase text-on-tertiary-container tracking-wider">
                  README QUALITY AUDIT
                </span>
                <span className="font-code-sm text-code-sm text-secondary-container bg-[#1B1C1E] px-2 py-0.5 rounded border border-[#24262B]">
                  ROAST VERDICT
                </span>
              </div>
              <div className="flex items-center gap-space-md">
                <ScoreBadge
                  score={repo.readmeScore}
                  grade={repo.readmeGrade}
                  size="md"
                  animate={false}
                />
                <div className="space-y-1">
                  <span className="font-headline-sm text-headline-sm text-surface uppercase tracking-tight block">
                    {repo.readmeScore >= 80
                      ? "SOLID DOCUMENTATION"
                      : repo.readmeScore >= 55
                      ? "NEEDS VISUAL POLISH"
                      : "CRITICAL GAPS FOUND"}
                  </span>
                  <p className="font-body-sm text-body-sm text-[#84847F] leading-snug">
                    {repo.roastNote}
                  </p>
                </div>
              </div>
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between font-code-sm text-code-sm text-[#84847F]">
                  <span>README Effectiveness Rating</span>
                  <span className="text-secondary-container font-semibold">
                    {repo.readmeScore}%
                  </span>
                </div>
                <ProgressBar
                  value={repo.readmeScore}
                  surface="dark"
                  variant="lime"
                />
              </div>
            </div>

            {/* 9-Point Inspection Checklist */}
            <div className="bg-surface-container-lowest border border-surface-container-highest rounded-2xl p-space-lg space-y-space-md shadow-sm">
              <div className="flex items-center justify-between border-b border-surface-container-highest pb-space-sm">
                <div>
                  <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block">
                    COMPREHENSIVE CRITERIA
                  </span>
                  <h2 className="font-headline-sm text-headline-sm uppercase tracking-tight text-primary">
                    9-Point README Inspection
                  </h2>
                </div>
                <div className="px-3 py-1 rounded-full bg-secondary-container text-primary font-code-sm text-code-sm font-bold">
                  {passedCount} / {repo.checklist.length} PASSED
                </div>
              </div>

              <div className="divide-y divide-surface-container">
                {repo.checklist.map((item) => (
                  <div
                    key={item.id}
                    className={`py-2.5 flex items-start justify-between gap-space-sm ${
                      item.status === "fail"
                        ? "bg-error-container/20 px-2 rounded"
                        : ""
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {item.status === "pass" ? (
                        <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      ) : item.status === "warn" ? (
                        <AlertTriangle className="w-4 h-4 text-[#F59F00] mt-0.5 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-error mt-0.5 shrink-0" />
                      )}
                      <div>
                        <span
                          className={`font-label-md text-[13px] uppercase tracking-wider block ${
                            item.status === "fail"
                              ? "text-error"
                              : "text-primary"
                          }`}
                        >
                          {item.label}
                        </span>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-code-sm text-code-sm font-semibold shrink-0 ${
                        item.status === "pass"
                          ? "text-secondary"
                          : item.status === "warn"
                          ? "text-[#B45309]"
                          : "text-error"
                      }`}
                    >
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-surface-container-low border border-border-ivory rounded-2xl p-space-lg space-y-space-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block">
                ACTIONABLE FIXES
              </span>
              <ul className="space-y-2 font-body-sm text-body-sm text-on-surface">
                {repo.suggestions.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="text-secondary font-bold">→</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
