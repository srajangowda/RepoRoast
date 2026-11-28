import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ReadmeReviewView } from "@/components/roast/ReadmeReviewView";
import { ErrorStateView } from "@/components/roast/ErrorStateView";
import { runProfileAnalysis, isAppDemoMode } from "@/lib/analyzer";
import { GitHubApiError } from "@/lib/github";
import { parseGitHubUsername } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string; repo: string }>;
}): Promise<Metadata> {
  const { username, repo } = await params;
  return {
    title: `${decodeURIComponent(repo)} README Review (@${decodeURIComponent(
      username
    )})`,
    description: `9-point README audit and AI improvement suggestions for ${decodeURIComponent(
      username
    )}/${decodeURIComponent(repo)}.`,
  };
}

export default async function RepoReviewPage({
  params,
}: {
  params: Promise<{ username: string; repo: string }>;
}) {
  const { username: rawUser, repo: rawRepo } = await params;
  const parsed = parseGitHubUsername(decodeURIComponent(rawUser));
  const repoName = decodeURIComponent(rawRepo);
  const demoMode = isAppDemoMode();

  if (!parsed.valid) {
    return (
      <PageShell demoMode={demoMode}>
        <ErrorStateView code="NOT_FOUND" username={rawUser} />
      </PageShell>
    );
  }

  try {
    const report = await runProfileAnalysis(parsed.username);
    const repoAudit =
      report.topRepos.find(
        (r) => r.name.toLowerCase() === repoName.toLowerCase()
      ) || report.topRepos[0];

    if (!repoAudit) {
      return (
        <PageShell demoMode={report.isDemo}>
          <ErrorStateView
            code="TOO_FEW_REPOS"
            username={report.username}
            message={`Repository "${repoName}" was not found among ${report.username}'s public repositories.`}
          />
        </PageShell>
      );
    }

    return (
      <PageShell demoMode={report.isDemo}>
        <ReadmeReviewView username={report.username} repo={repoAudit} />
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
