import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { DashboardView } from "@/components/roast/DashboardView";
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
    title: `@${decoded} GitHub Roast & Score`,
    description: `See @${decoded}'s RepoRoast score, README grades, strengths, and quick wins.`,
    openGraph: {
      images: [`/api/og/${encodeURIComponent(decoded)}`],
    },
    twitter: {
      card: "summary_large_image",
      images: [`/api/og/${encodeURIComponent(decoded)}`],
    },
  };
}

export default async function UserDashboardPage({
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
        <ErrorStateView
          code="NOT_FOUND"
          username={raw}
          message={parsed.error}
        />
      </PageShell>
    );
  }

  try {
    const report = await runProfileAnalysis(parsed.username);
    return (
      <PageShell demoMode={report.isDemo}>
        <DashboardView report={report} />
      </PageShell>
    );
  } catch (err) {
    const code =
      err instanceof GitHubApiError ? err.code : ("API_ERROR" as const);
    const message =
      err instanceof Error ? err.message : "Failed to load profile.";
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView
          code={code}
          username={parsed.username}
          message={message}
        />
      </PageShell>
    );
  }
}
