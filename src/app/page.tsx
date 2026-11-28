import Link from "next/link";
import { ArrowRight, BookOpen, FolderCode, Activity, Zap } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { UsernameInput } from "@/components/ui/UsernameInput";
import { Marquee } from "@/components/ui/Marquee";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RecentAnalysesStrip } from "@/components/roast/RecentAnalysesStrip";
import { FaqAccordion } from "@/components/roast/FaqAccordion";
import { isAppDemoMode } from "@/lib/analyzer";

const WHAT_WE_CHECK = [
  {
    icon: BookOpen,
    title: "Profile README",
    desc: "Structure, clarity, visual hierarchy, and whether your bio actually says what you build.",
    chip: "AVG GRADE: C+",
  },
  {
    icon: FolderCode,
    title: "Repo quality",
    desc: "Pinned repositories, documentation depth, license presence, and abandoned fork clutter.",
    chip: "42% UNDOCUMENTED",
  },
  {
    icon: Activity,
    title: "Activity & consistency",
    desc: "Commit cadence, green-square authenticity, and real shipping velocity over 12 months.",
    chip: "1.4K+ SIGNALS",
  },
  {
    icon: Zap,
    title: "Portfolio impact",
    desc: "First-impression score for engineering recruiters, founders, and open-source maintainers.",
    chip: "20 SEC AUDIT",
  },
];

const EXAMPLE_CARDS = [
  {
    username: "torvalds",
    score: 82,
    dark: true,
    metrics: [
      { label: "README", val: 38 },
      { label: "REPOS", val: 96 },
      { label: "ACTIVITY", val: 88 },
    ],
    quote:
      "\"Built Linux, still refuses to write a proper profile README. Iconic, yet terrifying for junior devs.\"",
  },
  {
    username: "alexdev",
    score: 84,
    dark: false,
    metrics: [
      { label: "README", val: 78 },
      { label: "REPOS", val: 88 },
      { label: "ACTIVITY", val: 91 },
    ],
    quote:
      "\"Strong engineering signals and clear project architecture, but pinned repos need architecture diagrams.\"",
  },
  {
    username: "elena-codes",
    score: 91,
    dark: false,
    metrics: [
      { label: "README", val: 94 },
      { label: "REPOS", val: 92 },
      { label: "ACTIVITY", val: 89 },
    ],
    quote:
      "\"Masterclass in developer brand and ergonomic software design. Repos look like polished product launches.\"",
  },
];

export default function HomePage() {
  const demoMode = isAppDemoMode();

  return (
    <PageShell demoMode={demoMode}>
      <div className="flex flex-col w-full">
        {/* HERO SECTION */}
        <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl lg:py-space-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant mb-space-lg">
                FREE GITHUB PROFILE ANALYZER
              </span>
              <h1 className="font-display-xl-mobile lg:font-display-xl text-display-xl-mobile lg:text-display-xl uppercase text-primary mb-space-lg">
                YOUR GITHUB. SCORED. ROASTED. FIXED
                <span className="text-secondary-container">.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-space-xl">
                Paste your username and get an AI score for your profile, repos
                and READMEs in 20 seconds.
              </p>

              <UsernameInput className="mb-space-md" />

              <div className="flex flex-wrap items-center gap-space-md">
                <span className="font-code-sm text-code-sm text-on-surface-variant">
                  No login. No signup. 100% free.
                </span>
                <span className="text-outline-variant">•</span>
                <div className="flex items-center gap-2 font-code-sm text-code-sm">
                  <span className="text-on-surface-variant">Try:</span>
                  {["torvalds", "alexdev", "elena-codes"].map((handle) => (
                    <Link
                      key={handle}
                      href={`/analyze/${handle}`}
                      className="text-primary font-semibold underline hover:text-secondary transition-colors"
                    >
                      @{handle}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Right: Brutalist Abstract Backdrop + Tilted Live Diagnostic Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Geometric Brutalist Backdrop replacing external image */}
                <div className="w-full h-72 rounded-xl bg-surface-container border border-border-ivory shadow-lg relative overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(#08090B 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <div className="w-40 h-40 rounded-full bg-primary relative flex items-center justify-center shadow-[6px_6px_0px_#CDF22B]">
                    <div className="w-16 h-16 rounded-full bg-secondary-container" />
                  </div>
                </div>

                {/* Tilted Live Diagnostic Card */}
                <div className="relative -mt-44 ml-4 lg:ml-8 bg-primary-container text-surface rounded-xl p-space-xl shadow-xl rotate-2 hover:rotate-0 transition-transform duration-300 border border-midnight-border">
                  <div className="flex items-center justify-between gap-space-md mb-space-lg">
                    <div>
                      <span className="font-eyebrow text-eyebrow uppercase text-on-primary-container block mb-1">
                        LIVE DIAGNOSTIC
                      </span>
                      <span className="font-code-lg text-code-lg text-surface">
                        @torvalds
                      </span>
                    </div>
                    <div className="bg-secondary-container text-primary font-headline-lg text-headline-lg px-4 py-2 rounded-lg leading-none">
                      82
                    </div>
                  </div>
                  <div className="space-y-space-sm mb-space-lg">
                    {[
                      { label: "README", val: 64 },
                      { label: "REPOS", val: 96 },
                      { label: "ACTIVITY", val: 88 },
                      { label: "PRESENTATION", val: 80 },
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="flex justify-between font-code-sm text-code-sm mb-1">
                          <span className="text-surface/80">{m.label}</span>
                          <span className="text-secondary-container">
                            {m.val}/100
                          </span>
                        </div>
                        <ProgressBar value={m.val} surface="dark" variant="lime" />
                      </div>
                    ))}
                  </div>
                  <p className="font-code-sm text-code-sm text-surface/80">
                    &ldquo;Built Linux, still refuses to write a proper profile
                    README. Iconic, yet terrifying for junior devs.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE STRIP */}
        <Marquee />

        {/* RECENT ANALYSES (LOCALSTORAGE) */}
        <RecentAnalysesStrip />

        {/* WHAT WE CHECK */}
        <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-3xl">
          <div className="mb-space-2xl">
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-space-md">
              DIAGNOSTIC SUITE
            </span>
            <h2 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-primary">
              WHAT WE CHECK
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {WHAT_WE_CHECK.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between border border-border-ivory/70"
                >
                  <div>
                    <Icon
                      className="w-7 h-7 text-primary mb-space-lg"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-headline-sm text-headline-sm uppercase text-primary mb-space-sm">
                      {card.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                      {card.desc}
                    </p>
                  </div>
                  <span className="font-code-sm text-code-sm text-secondary bg-secondary-container/30 px-3 py-1 rounded-full self-start">
                    {card.chip}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="w-full bg-surface-container py-space-3xl">
          <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin">
            <div className="mb-space-2xl flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-space-md">
                  THE PROCESS
                </span>
                <h2 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-primary">
                  HOW IT WORKS
                </h2>
              </div>
              <Link
                href="/how-it-works"
                className="font-label-md text-label-md uppercase text-primary underline hover:text-secondary transition-colors"
              >
                Read full scoring methodology →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xl">
              <div className="flex flex-col">
                <span className="font-display-xl text-display-xl text-primary leading-none mb-space-md">
                  01
                </span>
                <h3 className="font-headline-md text-headline-md uppercase text-primary mb-space-sm">
                  Paste username
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Drop any public GitHub handle into the analyzer. No OAuth
                  tokens or permissions required.
                </p>
              </div>
              <div className="flex flex-col">
                <span className="font-display-xl text-display-xl text-primary leading-none mb-space-md">
                  02
                </span>
                <h3 className="font-headline-md text-headline-md uppercase text-primary mb-space-sm">
                  AI analyzes
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Our engine reads your top repos, READMEs, and commit history
                  to calculate your deterministic score.
                </p>
              </div>
              <div className="flex flex-col">
                <span className="font-display-xl text-display-xl text-primary leading-none mb-space-md">
                  03
                </span>
                <h3 className="font-headline-md text-headline-md uppercase text-primary mb-space-sm">
                  Share your card
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Export your brutalist scorecard, fix the weak spots, and flex
                  your updated grade.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXAMPLE RESULTS */}
        <section
          id="examples"
          className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-3xl scroll-mt-24"
        >
          <div className="mb-space-2xl">
            <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-space-md">
              WALL OF SHAME &amp; FAME
            </span>
            <h2 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-primary">
              EXAMPLE RESULTS
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
            {EXAMPLE_CARDS.map((card) => (
              <Link
                key={card.username}
                href={`/u/${card.username}`}
                className={
                  card.dark
                    ? "bg-primary-container text-surface rounded-xl p-space-xl shadow-md flex flex-col justify-between hover:-translate-y-1 transition-transform"
                    : "bg-surface-container-lowest rounded-xl p-space-xl shadow-md border border-border-ivory/70 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                }
              >
                <div>
                  <div className="flex items-center justify-between mb-space-lg">
                    <span
                      className={`font-code-lg text-code-lg ${
                        card.dark ? "text-surface" : "text-primary"
                      }`}
                    >
                      @{card.username}
                    </span>
                    <span
                      className={`font-headline-md text-headline-md px-3 py-1 rounded-lg leading-none ${
                        card.dark
                          ? "bg-secondary-container text-primary"
                          : "bg-primary text-secondary-container"
                      }`}
                    >
                      {card.score}
                    </span>
                  </div>
                  <div className="space-y-space-sm mb-space-lg">
                    {card.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="flex justify-between font-code-sm text-code-sm mb-1">
                          <span
                            className={
                              card.dark
                                ? "text-surface/70"
                                : "text-on-surface-variant"
                            }
                          >
                            {m.label}
                          </span>
                          <span
                            className={
                              card.dark
                                ? "text-secondary-container"
                                : "text-primary"
                            }
                          >
                            {m.val}%
                          </span>
                        </div>
                        <ProgressBar
                          value={m.val}
                          surface={card.dark ? "dark" : "light"}
                          variant="lime"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <p
                  className={`font-code-sm text-code-sm ${
                    card.dark ? "text-surface/80" : "text-on-surface-variant"
                  }`}
                >
                  {card.quote}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-2xl">
          <div className="max-w-3xl mx-auto">
            <div className="mb-space-xl">
              <span className="font-eyebrow text-eyebrow uppercase text-on-surface-variant block mb-space-md">
                QUESTIONS
              </span>
              <h2 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-primary">
                FAQ
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="w-full bg-primary text-surface py-space-3xl mt-space-2xl">
          <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin flex flex-col items-center text-center">
            <span className="font-eyebrow text-eyebrow uppercase text-secondary-container mb-space-md">
              READY FOR THE TRUTH?
            </span>
            <h2 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-surface mb-space-xl max-w-2xl">
              STOP GUESSING HOW YOUR GITHUB LOOKS.
            </h2>
            <a
              href="#github-username-input"
              className="bg-secondary-container text-primary rounded-full px-8 py-4 font-label-md text-label-md uppercase inline-flex items-center gap-2 hover:bg-surface hover:text-primary transition-colors"
            >
              <span>Analyze my profile</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
