import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Clock, Ban } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { isAppDemoMode } from "@/lib/analyzer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "RepoRoast privacy policy: public GitHub data only, 24-hour cache, nothing sold.",
};

export default function PrivacyPage() {
  const demoMode = isAppDemoMode();

  return (
    <PageShell demoMode={demoMode}>
      <section className="max-w-4xl mx-auto px-gutter-mobile lg:px-margin py-space-2xl space-y-space-xl">
        <div className="space-y-space-sm border-b border-border-ivory pb-space-lg">
          <span className="font-eyebrow text-eyebrow uppercase text-secondary">
            PRIVACY &amp; DATA POLICY
          </span>
          <h1 className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg uppercase text-primary">
            PRIVACY<span className="text-secondary-container">.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Simple, transparent, and zero dark patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          <div className="rounded-2xl bg-surface-container-lowest border border-border-ivory p-space-lg space-y-2">
            <ShieldCheck className="w-6 h-6 text-secondary" />
            <h2 className="font-headline-sm text-headline-sm uppercase text-primary">
              Public Data Only
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We only read publicly available GitHub profile metadata, public
              repositories, public READMEs, and contribution graphs. Never
              private repos.
            </p>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-border-ivory p-space-lg space-y-2">
            <Clock className="w-6 h-6 text-secondary" />
            <h2 className="font-headline-sm text-headline-sm uppercase text-primary">
              24-Hour Cache
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Generated scorecards are cached for 24 hours to keep API usage
              fast and shareable, then automatically expire.
            </p>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-border-ivory p-space-lg space-y-2">
            <Ban className="w-6 h-6 text-secondary" />
            <h2 className="font-headline-sm text-headline-sm uppercase text-primary">
              Nothing Sold
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              No accounts, no login, no ad trackers, and we never sell or share
              developer data with third parties.
            </p>
          </div>
        </div>

        <div className="pt-space-md">
          <Link
            href="/"
            className="font-label-md text-label-md uppercase text-primary underline hover:text-secondary"
          >
            ← Back to RepoRoast
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
