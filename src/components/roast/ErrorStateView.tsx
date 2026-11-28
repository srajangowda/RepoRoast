"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, RefreshCw, Search, Zap, LockOpen } from "lucide-react";
import { UsernameInput } from "@/components/ui/UsernameInput";
import { Button } from "@/components/ui/Button";

export interface ErrorStateViewProps {
  code: "NOT_FOUND" | "RATE_LIMIT" | "TOO_FEW_REPOS" | "API_ERROR";
  username?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorStateView({
  code,
  username = "unknown",
  message,
  onRetry,
}: ErrorStateViewProps) {
  const router = useRouter();

  if (code === "NOT_FOUND") {
    return (
      <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg lg:p-space-xl shadow-[4px_4px_0px_#000000] border border-border-ivory">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-space-lg">
            <div className="flex items-center gap-space-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-error-container text-on-error-container font-code-sm text-code-sm font-semibold">
                HTTP 404
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-code-sm text-code-sm">
                ERR_HANDLE_UNRESOLVED
              </span>
            </div>
            <div className="font-code-sm text-code-sm text-outline flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-error" />
              <span>AUDIT ABORTED</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <h1 className="font-headline-lg text-headline-lg uppercase text-primary leading-none">
                GHOST IN THE SHELL: USER NOT FOUND.
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                We searched the public GitHub cosmos, but{" "}
                <span className="font-code-sm font-bold text-error line-through">
                  @{username}
                </span>{" "}
                has either deleted their account, renamed their handle, or does
                not exist.
              </p>

              <UsernameInput
                placeholder="try torvalds or alexdev..."
                buttonLabel="Re-roast handle"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-on-surface-variant font-code-sm text-code-sm">
                <span className="text-outline uppercase tracking-wider font-label-md">
                  Try sample profiles:
                </span>
                {["torvalds", "alexdev", "elena-codes"].map((h) => (
                  <Link
                    key={h}
                    href={`/analyze/${h}`}
                    className="text-primary underline hover:text-secondary transition-colors"
                  >
                    @{h}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-space-sm bg-surface-container p-space-md rounded-xl">
              <div className="flex items-center justify-between pb-space-sm">
                <span className="font-eyebrow text-eyebrow uppercase text-outline">
                  TRACE LOGS
                </span>
                <span className="font-code-sm text-code-sm text-error">
                  STATUS: 404
                </span>
              </div>
              <div className="bg-primary text-on-primary p-space-sm rounded font-code-sm text-code-sm flex flex-col gap-1 overflow-x-auto">
                <span className="text-on-primary-container">
                  &gt; GET /users/{username}
                </span>
                <span className="text-error">&lt; 404 Not Found</span>
                <span className="text-secondary-container mt-1">
                  {"// ZERO PROFILES MATCHED"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (code === "RATE_LIMIT") {
    return (
      <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl">
        <div className="rounded-xl bg-primary text-on-primary p-space-lg lg:p-space-xl shadow-[4px_4px_0px_#cdf22a]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-space-lg">
            <div className="flex items-center gap-space-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-code-sm text-code-sm font-semibold">
                HTTP 429
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-highest/20 text-on-primary font-code-sm text-code-sm">
                OCTOCAT_THROTTLED
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed font-code-sm text-code-sm font-semibold">
              <Zap className="w-4 h-4" />
              <span>COOLDOWN ACTIVE</span>
            </div>
          </div>

          <h1 className="font-headline-lg text-headline-lg uppercase text-on-primary leading-none mb-space-md">
            RATE LIMIT HIT. THE AUDITOR NEEDS ESPRESSO.
          </h1>
          <p className="font-body-md text-body-md text-on-primary-container leading-relaxed max-w-2xl mb-space-lg">
            {message ||
              "GitHub's API rate limiter stepped in. Please wait a minute and retry, or explore cached demo profiles in the meantime."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {onRetry && (
              <Button variant="lime" onClick={onRetry}>
                <RefreshCw className="w-4 h-4" /> Retry Analysis
              </Button>
            )}
            <Button variant="dark-subtle" href="/u/alexdev">
              View Sample Dashboard →
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (code === "TOO_FEW_REPOS") {
    return (
      <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl">
        <div className="rounded-xl bg-surface-container-low p-space-lg lg:p-space-xl shadow-[4px_4px_0px_#000000] border border-border-ivory">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-space-lg">
            <div className="flex items-center gap-space-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-highest text-on-surface font-code-sm text-code-sm font-semibold">
                HTTP 422
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-code-sm text-code-sm">
                COLD_START_INSUFFICIENT_DATA
              </span>
            </div>
          </div>

          <h1 className="font-headline-lg text-headline-lg uppercase text-primary leading-none mb-space-md">
            CAN&apos;T ROAST WHAT DOESN&apos;T EXIST.
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl leading-relaxed mb-space-lg">
            {message ||
              `@${username} has too few public non-fork repositories to compute a meaningful developer score.`}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-lg">
            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-secondary">
                01 // REVELATION
              </span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-primary mt-1">
                Make Projects Public
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Unhide weekend tools or side projects with clean READMEs.
              </p>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-secondary">
                02 // CURATION
              </span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-primary mt-1">
                Pin Your Best Repos
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Curate 3 to 6 flagship repositories on your profile overview.
              </p>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-secondary">
                03 // PRUNING
              </span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-primary mt-1">
                Ditch Dead Forks
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Archive zero-commit forks that dilute your profile signal.
              </p>
            </div>
          </div>

          <div className="p-space-md rounded-xl bg-primary text-on-primary flex flex-col sm:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                <LockOpen className="w-5 h-5 text-primary" />
              </div>
              <span className="font-body-sm text-body-sm text-on-primary-container">
                Try analyzing another profile or check our scoring guide.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="lime" onClick={() => router.push("/")}>
                <Search className="w-4 h-4" /> Search Another
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl">
      <div className="rounded-xl bg-surface-container-lowest p-space-lg lg:p-space-xl shadow-[4px_4px_0px_#000000] border border-border-ivory space-y-space-md">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-error-container text-on-error-container font-code-sm text-code-sm font-semibold">
          API ERROR
        </span>
        <h1 className="font-headline-lg text-headline-lg uppercase text-primary">
          SOMETHING BROKE IN THE AUDIT PIPELINE.
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {message || "An unexpected error occurred while analyzing this profile."}
        </p>
        <div className="flex gap-3">
          {onRetry && (
            <Button variant="primary" onClick={onRetry}>
              <RefreshCw className="w-4 h-4" /> Try Again
            </Button>
          )}
          <Button variant="outline" href="/">
            Back Home
          </Button>
        </div>
      </div>
    </section>
  );
}
