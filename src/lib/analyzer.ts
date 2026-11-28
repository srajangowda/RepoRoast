import { getCached, setCached, deleteCached } from "@/lib/cache";
import { fetchGitHubProfileData, isGitHubDemoMode } from "@/lib/github";
import { computeDeterministicScores } from "@/lib/scoring";
import { generateProfileAIInsights, isAIDemoMode } from "@/lib/ai";
import type { CategoryScore, CompareReport, RoastReport } from "@/types/roast";

export type AnalysisStepId =
  | "profile"
  | "repos"
  | "readmes"
  | "activity"
  | "verdict";

export interface AnalysisProgressEvent {
  step: AnalysisStepId;
  label: string;
  progress: number;
  detail?: string;
}

export function isAppDemoMode(): boolean {
  return isGitHubDemoMode() || isAIDemoMode();
}

export async function runProfileAnalysis(
  username: string,
  options?: {
    force?: boolean;
    onProgress?: (event: AnalysisProgressEvent) => void;
  }
): Promise<RoastReport> {
  const normalized = username.toLowerCase();
  const cacheKey = `roast:v1:${normalized}`;

  if (options?.force) {
    await deleteCached(cacheKey);
  } else {
    const cached = await getCached<RoastReport>(cacheKey);
    if (cached) {
      options?.onProgress?.({
        step: "verdict",
        label: "Loaded cached diagnostic report",
        progress: 100,
      });
      return cached;
    }
  }

  options?.onProgress?.({
    step: "profile",
    label: "Fetching profile data",
    progress: 18,
  });

  const ghData = await fetchGitHubProfileData(username);

  options?.onProgress?.({
    step: "repos",
    label: "Reading repository manifests",
    progress: 42,
    detail: `${ghData.repos.length} REPOS`,
  });

  options?.onProgress?.({
    step: "readmes",
    label: "Scanning READMEs & code smells",
    progress: 68,
    detail: `${ghData.topRepos.length} TOP READMES`,
  });

  const deterministic = computeDeterministicScores(ghData);

  options?.onProgress?.({
    step: "activity",
    label: "Checking commit timestamps & cadence",
    progress: 84,
  });

  const ai = await generateProfileAIInsights(
    ghData,
    deterministic.categories,
    deterministic.totalScore,
    deterministic.topRepos
  );

  // Merge AI per-repo notes if present
  const aiNoteMap = new Map(
    (ai.repoNotes || []).map((n) => [n.repoName.toLowerCase(), n])
  );
  const enrichedRepos = deterministic.topRepos.map((repo) => {
    const match = aiNoteMap.get(repo.name.toLowerCase());
    if (!match) return repo;
    return {
      ...repo,
      roastNote: match.roastNote || repo.roastNote,
      suggestions:
        match.suggestions && match.suggestions.length > 0
          ? match.suggestions
          : repo.suggestions,
    };
  });

  options?.onProgress?.({
    step: "verdict",
    label: "Compiling brutal verdict & grade letter",
    progress: 100,
  });

  const hashId = normalized
    .split("")
    .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000, 1000);

  const report: RoastReport = {
    id: `RR-${hashId}-${normalized.slice(0, 3).toUpperCase()}`,
    username: ghData.profile.login,
    generatedAt: new Date().toISOString(),
    isDemo: ghData.isDemo || isAIDemoMode(),
    totalScore: deterministic.totalScore,
    tierGrade: deterministic.tierGrade,
    verdictLabel: deterministic.verdictLabel,
    percentile: deterministic.percentile,
    profile: ghData.profile,
    categories: deterministic.categories,
    ai,
    topRepos: enrichedRepos,
    languages: ghData.languages,
    calendar: ghData.calendar,
    totalCommitsAnalyzed:
      ghData.calendar.totalContributions || ghData.recentEventCount * 12,
  };

  await setCached(cacheKey, report);
  return report;
}

export async function runCompareAnalysis(
  usernameA: string,
  usernameB: string
): Promise<CompareReport> {
  const [a, b] = await Promise.all([
    runProfileAnalysis(usernameA),
    runProfileAnalysis(usernameB),
  ]);

  const pointSpread = Math.abs(a.totalScore - b.totalScore);
  const winner: CompareReport["winner"] =
    a.totalScore > b.totalScore ? "a" : b.totalScore > a.totalScore ? "b" : "tie";

  const categoryWinners = {} as CompareReport["categoryWinners"];
  for (const catA of a.categories) {
    const catB = b.categories.find((c) => c.key === catA.key)!;
    const diff = Math.abs(catA.score - catB.score);
    const catWinner: "a" | "b" | "tie" =
      catA.score > catB.score ? "a" : catB.score > catA.score ? "b" : "tie";

    const winnerHandle =
      catWinner === "a" ? `@${a.username}` : `@${b.username}`;
    const reason =
      catWinner === "tie"
        ? `Dead heat at ${catA.score}/100.`
        : `${winnerHandle} leads ${catA.label.toLowerCase()} by +${diff} pts (${Math.max(
            catA.score,
            catB.score
          )} vs ${Math.min(catA.score, catB.score)}).`;

    categoryWinners[catA.key as CategoryScore["key"]] = {
      winner: catWinner,
      diff,
      reason,
    };
  }

  const aiSummary =
    winner === "tie"
      ? `@${a.username} and @${b.username} are deadlocked at ${a.totalScore}/100. Both profiles show comparable engineering polish.`
      : `@${winner === "a" ? a.username : b.username} takes the crown (${Math.max(
          a.totalScore,
          b.totalScore
        )} vs ${Math.min(
          a.totalScore,
          b.totalScore
        )}), separating from the pack on documentation clarity and repository polish.`;

  return {
    a,
    b,
    winner,
    pointSpread,
    aiSummary,
    categoryWinners,
  };
}
