import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CompareView } from "@/components/roast/CompareView";
import { ErrorStateView } from "@/components/roast/ErrorStateView";
import { runCompareAnalysis, isAppDemoMode } from "@/lib/analyzer";
import { GitHubApiError } from "@/lib/github";
import { parseGitHubUsername } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ a: string; b: string }>;
}): Promise<Metadata> {
  const { a, b } = await params;
  return {
    title: `@${decodeURIComponent(a)} vs @${decodeURIComponent(b)} — Dev Roast Battle`,
    description: `Head-to-head GitHub profile comparison between @${decodeURIComponent(
      a
    )} and @${decodeURIComponent(b)}.`,
  };
}

export default async function ShareableComparePage({
  params,
}: {
  params: Promise<{ a: string; b: string }>;
}) {
  const { a: rawA, b: rawB } = await params;
  const parsedA = parseGitHubUsername(decodeURIComponent(rawA));
  const parsedB = parseGitHubUsername(decodeURIComponent(rawB));
  const demoMode = isAppDemoMode();

  if (!parsedA.valid || !parsedB.valid) {
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView
          code="NOT_FOUND"
          username={!parsedA.valid ? rawA : rawB}
        />
      </PageShell>
    );
  }

  try {
    const compare = await runCompareAnalysis(
      parsedA.username,
      parsedB.username
    );
    return (
      <PageShell demoMode={compare.a.isDemo || compare.b.isDemo}>
        <CompareView
          initialCompare={compare}
          initialA={parsedA.username}
          initialB={parsedB.username}
        />
      </PageShell>
    );
  } catch (err) {
    const code =
      err instanceof GitHubApiError ? err.code : ("API_ERROR" as const);
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView
          code={code}
          username={parsedA.username}
          message={err instanceof Error ? err.message : undefined}
        />
      </PageShell>
    );
  }
}
