import React from "react";
import { ArrowRight, CheckCircle2, Flame, RefreshCw, Sparkles, Terminal } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { UsernameInput } from "@/components/ui/UsernameInput";
import { ScoreBadge, GradePill } from "@/components/ui/ScoreBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Marquee } from "@/components/ui/Marquee";

const COLOR_SWATCHES = [
  { name: "Soft Ivory (Surface)", hex: "#FAF8F3", className: "bg-ivory border border-border-ivory" },
  { name: "Midnight Black", hex: "#08090B", className: "bg-midnight text-ivory" },
  { name: "Neon Lime", hex: "#CDF22B", className: "bg-lime text-primary" },
  { name: "Primary Container", hex: "#1B1C1E", className: "bg-primary-container text-ivory" },
  { name: "Surface Container", hex: "#F0EEE9", className: "bg-surface-container text-primary" },
  { name: "Error", hex: "#BA1A1A", className: "bg-error text-on-error" },
];

export default function StyleguidePage() {
  return (
    <PageShell demoMode>
      <div className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl space-y-space-3xl">
        {/* Header */}
        <section className="space-y-space-md border-b border-border-ivory pb-space-xl">
          <Chip variant="lime">PHASE 1 // DESIGN SYSTEM</Chip>
          <h1 className="font-display-lg-mobile lg:font-display-xl text-display-lg-mobile lg:text-display-xl uppercase text-primary">
            REPOROAST STYLEGUIDE<span className="text-secondary-container">.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Brutalist editorial design tokens extracted directly from UI-Design: Soft Ivory, Midnight Black, Neon Lime, Anton display typography, Inter body, Space Grotesk labels, and JetBrains Mono telemetry.
          </p>
        </section>

        {/* Colors */}
        <section className="space-y-space-lg">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-1">
              01 // PALETTE
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
              Color Tokens
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-md">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-xl overflow-hidden border border-border-ivory bg-surface-container-lowest shadow-sm"
              >
                <div className={`h-24 p-3 flex items-end ${swatch.className}`}>
                  <span className="font-code-sm text-code-sm font-bold">{swatch.hex}</span>
                </div>
                <div className="p-3">
                  <p className="font-label-md text-[12px] uppercase text-primary">
                    {swatch.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-space-lg">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-1">
              02 // TYPOGRAPHY
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
              Font Scales
            </h2>
          </div>
          <Card variant="ivory" padding="lg" className="space-y-space-md">
            <div>
              <span className="font-code-sm text-code-sm text-outline">display-xl / Anton 96px</span>
              <div className="font-display-lg lg:font-display-xl text-display-lg lg:text-display-xl uppercase text-primary">
                BRUTAL HONESTY
              </div>
            </div>
            <div>
              <span className="font-code-sm text-code-sm text-outline">headline-lg / Anton 48px</span>
              <div className="font-headline-lg text-headline-lg uppercase text-primary">
                WHAT WE CHECK
              </div>
            </div>
            <div>
              <span className="font-code-sm text-code-sm text-outline">headline-sm / Anton 24px</span>
              <div className="font-headline-sm text-headline-sm uppercase text-primary">
                PROFILE README AUDIT
              </div>
            </div>
            <div>
              <span className="font-code-sm text-code-sm text-outline">eyebrow &amp; label-md / Space Grotesk</span>
              <div className="flex flex-wrap gap-space-md items-center mt-1">
                <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant">
                  DIAGNOSTIC SUITE
                </span>
                <span className="font-label-md text-label-md uppercase text-primary">
                  Analyze my profile
                </span>
              </div>
            </div>
            <div>
              <span className="font-code-sm text-code-sm text-outline">body-lg &amp; body-md / Inter</span>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Paste your username and get an AI score for your profile, repos and READMEs in 20 seconds.
              </p>
            </div>
            <div>
              <span className="font-code-sm text-code-sm text-outline">code-lg &amp; code-sm / JetBrains Mono</span>
              <div className="font-code-lg text-code-lg text-primary">
                @torvalds • github.com/torvalds
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons & Inputs */}
        <section className="space-y-space-lg">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-1">
              03 // CONTROLS
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
              Buttons, Inputs &amp; Chips
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
            <Card variant="ivory" padding="lg" className="space-y-space-lg">
              <div className="flex flex-wrap gap-space-sm">
                <Button variant="primary">
                  Analyze now <ArrowRight className="w-4 h-4 text-secondary-container" />
                </Button>
                <Button variant="lime">
                  Share my card <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline">
                  <RefreshCw className="w-4 h-4" /> Re-analyze
                </Button>
                <Button variant="subtle" size="sm">
                  Export JSON
                </Button>
              </div>
              <div className="flex flex-wrap gap-space-sm">
                <Chip variant="lime">
                  <Sparkles className="w-3.5 h-3.5" /> POTENTIAL: +15 PTS
                </Chip>
                <Chip variant="lime-soft">AVG GRADE: C+</Chip>
                <Chip variant="dark">VERIFIED MAINTAINER</Chip>
                <Chip variant="success">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 4 HIGHLIGHTS
                </Chip>
                <Chip variant="warning">4 ISSUES</Chip>
                <Chip variant="error">HTTP 404</Chip>
              </div>
            </Card>

            <Card variant="subtle" padding="lg" className="space-y-space-md">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block">
                HERO USERNAME INPUT (VALIDATES USERNAME, @HANDLE, OR URL)
              </span>
              <UsernameInput />
            </Card>
          </div>
        </section>

        {/* Cards, ScoreBadge, Progress Bars */}
        <section className="space-y-space-lg">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-1">
              04 // DATA DISPLAY
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-primary">
              Cards, Score Badges &amp; Progress Bars
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
            <Card variant="dark" shadow="lime" padding="lg" className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-space-lg">
              <ScoreBadge score={82} />
              <div className="flex-1 space-y-space-sm w-full">
                <span className="font-eyebrow text-eyebrow uppercase text-secondary-container flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> EXECUTIVE VERDICT
                </span>
                <h3 className="font-headline-lg text-headline-lg uppercase text-ivory">
                  RECRUITER READY.
                </h3>
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between font-code-sm text-code-sm">
                    <span className="text-ivory/80">README</span>
                    <span className="text-secondary-container">78/100</span>
                  </div>
                  <ProgressBar value={78} surface="dark" variant="lime" shimmer />
                </div>
              </div>
            </Card>

            <Card variant="ivory" shadow="brutal" padding="lg" className="lg:col-span-5 space-y-space-md">
              <div className="flex items-center justify-between">
                <span className="font-headline-sm text-headline-sm uppercase text-primary">
                  README GRADES
                </span>
                <Terminal className="w-5 h-5 text-on-surface-variant" />
              </div>
              <div className="flex flex-wrap gap-space-sm">
                <GradePill grade="A+" />
                <GradePill grade="A" />
                <GradePill grade="B" />
                <GradePill grade="C+" />
                <GradePill grade="D" />
                <GradePill grade="F" />
              </div>
              <div className="space-y-2 pt-2">
                <div className="flex justify-between font-code-sm text-code-sm">
                  <span>Repo Quality</span>
                  <span className="font-bold">88/100</span>
                </div>
                <ProgressBar value={88} surface="light" variant="lime" />
                <div className="flex justify-between font-code-sm text-code-sm">
                  <span>Critical Flaws</span>
                  <span className="text-error font-bold">32/100</span>
                </div>
                <ProgressBar value={32} surface="light" variant="error" />
              </div>
            </Card>
          </div>
        </section>
      </div>

      {/* Marquee */}
      <Marquee />
    </PageShell>
  );
}
