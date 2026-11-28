import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ShareCardView } from "@/components/roast/ShareCardView";
import { ErrorStateView } from "@/components/roast/ErrorStateView";
import { runProfileAnalysis, isAppDemoMode } from "@/lib/analyzer";
import { GitHubApiError } from "@/lib/github";
import { parseGitHubUsername } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const decoded = decodeURIComponent(username);
  return {
    title: `Share @${decoded}'s RepoRoast Score Card`,
    description: `Download and share @${decoded}'s 1200x630 RepoRoast score card.`,
    openGraph: {
      images: [`/api/og/${encodeURIComponent(decoded)}`],
    },
  };
}

export default async function SharePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username: raw } = await params;
  const parsed = parseGitHubUsername(decodeURIComponent(raw));
  const demoMode = isAppDemoMode();

  if (!parsed.valid) {
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView code="NOT_FOUND" username={raw} />
      </PageShell>
    );
  }

  try {
    const report = await runProfileAnalysis(parsed.username);
    return (
      <PageShell demoMode={report.isDemo}>
        <ShareCardView report={report} />
      </PageShell>
    );
  } catch (err) {
    const code =
      err instanceof GitHubApiError ? err.code : ("API_ERROR" as const);
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView
          code={code}
          username={parsed.username}
          message={err instanceof Error ? err.message : undefined}
        />
      </PageShell>
    );
  }
}
