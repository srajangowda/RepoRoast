import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldCheck, Sigma } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { isAppDemoMode } from "@/lib/analyzer";

export const metadata: Metadata = {
  title: "How We Score — Methodology",
  description:
    "Exact mathematical weighting behind every RepoRoast 0-100 GitHub profile score.",
};

const PILLARS = [
  {
    id: "#01_PROFILE",
    weight: "20% WEIGHT",
    title: "Profile README & Positioning",
    desc: "First impression telemetry evaluating high-level developer clarity, immediate narrative hook, and portfolio curation.",
    checks: [
      "Existence of username/username profile README",
      "Clear 1-sentence value proposition & tech identity",
      "Skills, featured projects & direct contact links",
      "Visual hierarchy with badges, banners, or diagrams",
    ],
    barClass: "bg-primary",
    badgeClass: "bg-primary text-surface",
  },
  {
    id: "#02_REPO_QUALITY",
    weight: "25% WEIGHT",
    title: "Repository Quality & Hygiene",
    desc: "Inspection of your public repositories for descriptions, topic tags, OSI licenses, and active shipping.",
    checks: [
      "Clear one-line repository descriptions",
      "Discovery topic tags & OSI-approved licenses",
      "Recent commit activity within the last 90 days",
      "Original repositories vs. stale unarchived forks",
    ],
    barClass: "bg-secondary-container",
    badgeClass: "bg-secondary-container text-primary",
  },
  {
    id: "#03_README_DEPTH",
    weight: "25% WEIGHT",
    title: "README Quality & Documentation",
    desc: "9-point inspection across your top 6 non-fork repositories for onboarding speed and clarity.",
    checks: [
      "Title, value proposition & live demo/docs links",
      "Screenshots, demo GIFs, or Mermaid architecture diagrams",
      "Copy-pasteable installation & quickstart code blocks",
      "Tech stack, license attribution & contributing guide",
    ],
    barClass: "bg-primary",
    badgeClass: "bg-primary text-surface",
  },
  {
    id: "#04_CADENCE",
    weight: "15% WEIGHT",
    title: "Activity Cadence & Consistency",
    desc: "12-month contribution calendar telemetry tracking real developer velocity and active weeks.",
    checks: [
      "Active weeks across rolling 52-week calendar",
      "Total annual contribution volume",
      "Current contribution streak durability",
      "Recent public shipping events",
    ],
    barClass: "bg-surface-container-highest",
    badgeClass: "bg-surface-container-high text-primary",
  },
  {
    id: "#05_PRESENTATION",
    weight: "15% WEIGHT",
    title: "Social Polish & Presentation",
    desc: "Profile completeness signals that determine how engineering recruiters perceive your account in 7 seconds.",
    checks: [
      "Custom avatar & display name",
      "Concise bio & geographic location",
      "Portfolio website or social links",
      "Pinned flagship repos & clean naming",
    ],
    barClass: "bg-on-surface-variant",
    badgeClass: "bg-on-surface-variant text-surface",
  },
];

export default function HowItWorksPage() {
  const demoMode = isAppDemoMode();

  return (
    <PageShell demoMode={demoMode}>
      <div className="flex flex-col w-full">
        {/* Hero */}
        <section className="max-w-[1440px] mx-auto w-full px-gutter-mobile lg:px-margin pt-space-xl pb-space-2xl">
          <div className="flex flex-col items-start max-w-5xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-primary-container text-surface mb-space-lg shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
              <span className="font-eyebrow text-eyebrow uppercase tracking-widest text-secondary-container">
                SCORING METHODOLOGY // REPO AUDIT ENGINE V2.4
              </span>
            </div>

            <h1 className="font-display-lg-mobile lg:font-display-xl text-display-lg-mobile lg:text-display-xl tracking-tight uppercase text-primary leading-none">
              HOW WE SCORE<span className="text-secondary-fixed">.</span>
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-space-md leading-relaxed">
              Your numeric 0–100 score is computed by a deterministic,
              unit-tested scoring engine across 5 weighted pillars. AI is used
              only to explain findings, roast weak spots, and suggest README
              improvements.
            </p>

            {/* Transparency Card */}
            <div className="w-full mt-space-xl p-space-lg rounded-xl bg-primary-container text-surface shadow-[4px_4px_0px_#000000]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md">
                <div className="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center shrink-0 text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-label-md text-label-md uppercase tracking-wider text-secondary-container">
                      TRANSPARENCY GUARANTEE: WE ONLY READ PUBLIC DATA
                    </span>
                    <span className="font-code-sm text-code-sm px-2 py-0.5 rounded bg-surface/10 text-surface/80">
                      READ-ONLY AUDIT
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-surface/75 mt-1 leading-normal">
                    RepoRoast never requests write permissions, private OAuth
                    scopes, or access to private repositories.
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-1.5 font-code-sm text-code-sm text-secondary-container">
                  <Lock className="w-4 h-4" />
                  <span>ZERO TOKEN LEAK</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 100% Weight Distribution Bar */}
        <section className="w-full bg-surface-container-low py-space-2xl">
          <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin">
            <div className="mb-space-lg">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant tracking-wider block mb-1">
                Normalized Aggregation
              </span>
              <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
                THE 100% WEIGHT DISTRIBUTION
              </h2>
            </div>

            <div className="w-full bg-surface-container rounded-xl p-space-md shadow-sm">
              <div className="w-full h-8 rounded-lg overflow-hidden flex gap-1 bg-surface-container-highest">
                <div
                  className="h-full bg-primary flex items-center justify-center text-surface font-code-sm text-code-sm font-semibold"
                  style={{ width: "20%" }}
                >
                  20%
                </div>
                <div
                  className="h-full bg-secondary-container flex items-center justify-center text-primary font-code-sm text-code-sm font-bold"
                  style={{ width: "25%" }}
                >
                  25%
                </div>
                <div
                  className="h-full bg-primary flex items-center justify-center text-surface font-code-sm text-code-sm font-semibold"
                  style={{ width: "25%" }}
                >
                  25%
                </div>
                <div
                  className="h-full bg-surface-container-highest flex items-center justify-center text-primary font-code-sm text-code-sm font-semibold"
                  style={{ width: "15%" }}
                >
                  15%
                </div>
                <div
                  className="h-full bg-on-surface-variant flex items-center justify-center text-surface font-code-sm text-code-sm font-semibold"
                  style={{ width: "15%" }}
                >
                  15%
                </div>
              </div>
            </div>

            <div className="mt-space-lg p-space-lg rounded-xl bg-primary-container text-surface flex flex-col md:flex-row md:items-center justify-between gap-space-md shadow-[4px_4px_0px_#cdf22a]">
              <div className="flex items-center gap-space-md">
                <Sigma className="w-8 h-8 text-secondary-container shrink-0" />
                <div>
                  <div className="font-eyebrow text-eyebrow uppercase text-secondary-container tracking-wider">
                    Deterministic Formula
                  </div>
                  <div className="font-code-md sm:font-code-lg text-code-md sm:text-code-lg text-surface font-mono mt-0.5">
                    Final Score = round( Σ (Pillar_Score × Pillar_Weight) )
                  </div>
                </div>
              </div>
              <div className="font-code-sm text-code-sm text-surface/80 bg-surface/10 px-3 py-1.5 rounded-lg shrink-0">
                90+ Hiring Magnet • 75+ Recruiter Ready • 50+ Getting There
              </div>
            </div>
          </div>
        </section>

        {/* 5 Pillars Grid */}
        <section className="max-w-[1440px] mx-auto w-full px-gutter-mobile lg:px-margin py-space-3xl">
          <div className="mb-space-2xl">
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant tracking-wider block mb-2">
              Audit Vector Matrix
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
              THE 5 SCORING PILLARS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {PILLARS.map((p) => (
              <div
                key={p.id}
                className="rounded-xl bg-surface-container-lowest p-space-xl flex flex-col justify-between shadow-sm border border-border-ivory relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${p.barClass}`} />
                <div>
                  <div className="flex items-center justify-between mb-space-md">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full font-code-sm text-code-sm font-bold ${p.badgeClass}`}
                    >
                      {p.weight}
                    </span>
                    <span className="font-code-sm text-code-sm text-on-surface-variant">
                      {p.id}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm uppercase text-primary mb-space-sm">
                    {p.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    {p.desc}
                  </p>
                  <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-2">
                    {p.checks.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            <div className="rounded-xl bg-primary-container p-space-xl text-surface flex flex-col justify-between shadow-[4px_4px_0px_#000000]">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-primary font-code-sm text-code-sm font-bold mb-space-md">
                  READY TO TEST?
                </span>
                <h3 className="font-headline-sm text-headline-sm uppercase text-surface mb-space-sm">
                  Run Your Own Diagnostic
                </h3>
                <p className="font-body-sm text-body-sm text-surface/75 mb-space-lg">
                  See how your profile scores across all 5 pillars in under 20
                  seconds.
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-secondary-container text-primary font-label-md text-label-md uppercase tracking-wider hover:bg-surface transition-colors"
              >
                Analyze My Profile →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
