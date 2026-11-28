import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CompareView } from "@/components/roast/CompareView";
import { runCompareAnalysis, isAppDemoMode } from "@/lib/analyzer";
import { parseGitHubUsername } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Compare Two GitHub Profiles",
  description:
    "Head-to-head GitHub profile comparison. See category-by-category scores, README grades, and AI verdicts.",
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const sp = await searchParams;
  const userA = parseGitHubUsername(sp.a || "alexdev");
  const userB = parseGitHubUsername(sp.b || "elena-codes");
  const demoMode = isAppDemoMode();

  let compare = null;
  if (userA.valid && userB.valid) {
    try {
      compare = await runCompareAnalysis(userA.username, userB.username);
    } catch {
      compare = null;
    }
  }

  return (
    <PageShell demoMode={demoMode}>
      <CompareView
        initialCompare={compare}
        initialA={userA.valid ? userA.username : "alexdev"}
        initialB={userB.valid ? userB.username : "elena-codes"}
      />
    </PageShell>
  );
}
