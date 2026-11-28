import type {
  AIAnalysisOutput,
  CategoryScore,
  FetchedGitHubData,
  GitHubRepo,
  ReadmeChecklistItem,
  RepoAudit,
} from "@/types/roast";

export function getTierGrade(score: number): string {
  if (score >= 95) return "A+";
  if (score >= 90) return "A";
  if (score >= 82) return "A-";
  if (score >= 75) return "B+";
  if (score >= 65) return "B";
  if (score >= 55) return "C+";
  if (score >= 45) return "C";
  if (score >= 30) return "D";
  return "F";
}

export const CATEGORY_WEIGHTS = {
  profileReadme: 0.2,
  repoQuality: 0.25,
  readmeQuality: 0.25,
  activity: 0.15,
  presentation: 0.15,
} as const;

export function getVerdictLabel(score: number): string {
  if (score >= 90) return "Hiring magnet";
  if (score >= 75) return "Recruiter ready";
  if (score >= 50) return "Getting there";
  return "Needs a glow up";
}

export function getPercentile(score: number): number {
  if (score >= 95) return 1;
  if (score >= 90) return 3;
  if (score >= 85) return 6;
  if (score >= 80) return 11;
  if (score >= 75) return 18;
  if (score >= 65) return 32;
  if (score >= 50) return 52;
  return 78;
}

export function scoreProfileReadme(readme: string | null): {
  score: number;
  summary: string;
} {
  if (!readme || readme.trim().length < 20) {
    return {
      score: 12,
      summary:
        "No profile README (username/username) found. You are missing your prime above-the-fold recruiter pitch.",
    };
  }

  const lower = readme.toLowerCase();
  let score = 20; // exists

  // Intro / headline
  if (/^#\s+.+|hi,?\s+i'?m|hello|building|engineer|developer/im.test(readme)) {
    score += 18;
  }
  // Skills / tech stack
  if (
    /skills|tech stack|languages|tools|typescript|rust|python|react|go|node/i.test(
      lower
    )
  ) {
    score += 14;
  }
  // Links (portfolio, socials, shields)
  if (/https?:\/\/[^\s)]+/i.test(readme)) {
    score += 12;
  }
  // Projects / featured work
  if (/project|featured|pinned|built|shipped|open source/i.test(lower)) {
    score += 12;
  }
  // Contact / CTA
  if (/contact|email|reach|linkedin|twitter|x\.com|mailto:/i.test(lower)) {
    score += 12;
  }
  // Visuals (images, badges, SVG)
  if (/!\[.*?\]\(.*?\)|<img|shields\.io|github-readme-stats/i.test(readme)) {
    score += 12;
  }

  const clamped = Math.min(100, score);
  const summary =
    clamped >= 80
      ? "Strong profile README with clear positioning, tech stack, links, and visual hierarchy."
      : clamped >= 55
      ? "Decent profile README, but missing visual hooks, featured projects, or direct contact links."
      : "Sparse profile README. Add a crisp 1-line intro, tech stack, and featured project links.";

  return { score: clamped, summary };
}

export function scoreRepoQuality(repos: GitHubRepo[]): {
  score: number;
  summary: string;
} {
  if (repos.length === 0) {
    return {
      score: 10,
      summary: "No public repositories found to evaluate engineering quality.",
    };
  }

  const nonForks = repos.filter((r) => !r.fork && !r.archived);
  const sample = nonForks.length > 0 ? nonForks : repos;

  const withDesc = sample.filter(
    (r) => r.description && r.description.trim().length > 10
  ).length;
  const withTopics = sample.filter((r) => r.topics.length >= 2).length;
  const withLicense = sample.filter((r) => Boolean(r.license)).length;

  const now = Date.now();
  const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;
  const recentlyActive = sample.filter(
    (r) => now - new Date(r.pushedAt).getTime() <= ninetyDaysMs
  ).length;

  const originalRatio = nonForks.length / repos.length;
  const hasPinnedOrStarred = sample.some(
    (r) => r.isPinned || r.stargazersCount >= 5
  );

  const descScore = (withDesc / sample.length) * 25;
  const topicScore = (withTopics / sample.length) * 15;
  const licenseScore = (withLicense / sample.length) * 20;
  const activityScore = (recentlyActive / sample.length) * 20;
  const originalScore = originalRatio * 12;
  const pinnedScore = hasPinnedOrStarred ? 8 : 2;

  const total = Math.round(
    Math.min(
      100,
      descScore +
        topicScore +
        licenseScore +
        activityScore +
        originalScore +
        pinnedScore
    )
  );

  const summary =
    total >= 80
      ? "Well-maintained original repositories with crisp descriptions, OSI licenses, and recent shipping activity."
      : total >= 55
      ? "Solid repo foundation, though some projects lack descriptions, topic tags, or explicit licenses."
      : "Too many undocumented repos or stale forks. Add descriptions, licenses, and archive old experiments.";

  return { score: total, summary };
}

export function evaluateRepoReadme(repo: GitHubRepo): RepoAudit {
  const md = repo.readmeContent || "";
  const lower = md.toLowerCase();

  const hasTitle = /^#\s+\S+/m.test(md) || /<h1/i.test(md);
  const hasDesc = md.trim().length > 120;
  const hasVisuals =
    /!\[.*?\]\(.*?\)|<img|<video|\.gif|\.png|\.svg|```mermaid/i.test(md);
  const hasInstall =
    /install|npm\s+i|pnpm|yarn|cargo\s+install|pip\s+install|brew\s+install|docker\s+run|git\s+clone/i.test(
      lower
    );
  const hasUsage =
    /usage|quickstart|getting started|example|```[a-z]+/i.test(lower);
  const hasStack =
    /tech stack|built with|architecture|dependencies|powered by|features/i.test(
      lower
    );
  const hasLiveLink =
    Boolean(repo.homepage) ||
    /demo|live|preview|docs|https?:\/\/(?!img\.shields\.io)/i.test(lower);
  const hasLicense =
    Boolean(repo.license) || /license|mit|apache|gpl/i.test(lower);
  const hasContributing = /contribut|pull request|development/i.test(lower);

  const checklist: ReadmeChecklistItem[] = [
    {
      id: "title",
      label: "1. Title & Header",
      status: hasTitle ? "pass" : "fail",
      detail: hasTitle
        ? "Clear markdown H1 title found."
        : "Missing top-level # Title heading.",
      pointsImpact: 12,
    },
    {
      id: "description",
      label: "2. Value Proposition",
      status: hasDesc ? "pass" : md.trim().length > 40 ? "warn" : "fail",
      detail: hasDesc
        ? "Substantial project overview present."
        : "README is too short; explain what the project does and why.",
      pointsImpact: 14,
    },
    {
      id: "visuals",
      label: "3. Visuals & Screenshots",
      status: hasVisuals ? "pass" : "fail",
      detail: hasVisuals
        ? "Contains embedded screenshot, diagram, or badge media."
        : "No screenshots, demo GIFs, or Mermaid architecture diagrams.",
      pointsImpact: 15,
    },
    {
      id: "install",
      label: "4. Installation Steps",
      status: hasInstall ? "pass" : "fail",
      detail: hasInstall
        ? "Copy-pasteable installation instructions detected."
        : "Missing installation or setup commands.",
      pointsImpact: 14,
    },
    {
      id: "usage",
      label: "5. Usage & Quickstart",
      status: hasUsage ? "pass" : "fail",
      detail: hasUsage
        ? "Code examples or quickstart usage section included."
        : "No usage examples or code snippets found.",
      pointsImpact: 14,
    },
    {
      id: "stack",
      label: "6. Tech Stack & Features",
      status: hasStack ? "pass" : "warn",
      detail: hasStack
        ? "Highlights features, architecture, or tech stack."
        : "Consider listing key features and technologies used.",
      pointsImpact: 10,
    },
    {
      id: "live",
      label: "7. Live Demo / Docs Link",
      status: hasLiveLink ? "pass" : "warn",
      detail: hasLiveLink
        ? "Includes live URL, homepage, or external docs link."
        : "Add a live demo URL or hosted documentation link.",
      pointsImpact: 8,
    },
    {
      id: "license",
      label: "8. License Attribution",
      status: hasLicense ? "pass" : "fail",
      detail: hasLicense
        ? `License documented${repo.license ? ` (${repo.license})` : ""}.`
        : "Missing LICENSE file or license section.",
      pointsImpact: 7,
    },
    {
      id: "contributing",
      label: "9. Contributing Guide",
      status: hasContributing ? "pass" : "warn",
      detail: hasContributing
        ? "Contribution expectations are documented."
        : "Add a short Contributing section for outside PRs.",
      pointsImpact: 6,
    },
  ];

  const earned = checklist.reduce((sum, item) => {
    if (item.status === "pass") return sum + item.pointsImpact;
    if (item.status === "warn") return sum + Math.round(item.pointsImpact * 0.4);
    return sum;
  }, 0);

  const readmeScore = md.trim().length === 0 ? 10 : Math.min(100, earned);
  const readmeGrade = getTierGrade(readmeScore);

  const failing = checklist.filter((c) => c.status === "fail");
  const roastNote =
    md.trim().length === 0
      ? "Zero README found. Visitors have to read raw source code just to guess what this does."
      : failing.length === 0
      ? "Crisp, recruiter-ready documentation with install steps, usage, and visual proof."
      : `Solid core, but missing ${failing
          .slice(0, 2)
          .map((f) => f.label.replace(/^\d+\.\s*/, "").toLowerCase())
          .join(" and ")}.`;

  const suggestions = checklist
    .filter((c) => c.status !== "pass")
    .slice(0, 4)
    .map((c) => c.detail);

  return {
    name: repo.name,
    fullName: repo.fullName,
    description: repo.description,
    htmlUrl: repo.htmlUrl,
    homepage: repo.homepage,
    language: repo.language,
    stars: repo.stargazersCount,
    forks: repo.forksCount,
    watchers: repo.watchersCount,
    pushedAt: repo.pushedAt,
    readmeContent: repo.readmeContent,
    readmeScore,
    readmeGrade,
    roastNote,
    checklist,
    suggestions:
      suggestions.length > 0
        ? suggestions
        : ["Keep benchmarks and release notes updated as the project evolves."],
  };
}

export function scoreActivity(data: FetchedGitHubData): {
  score: number;
  summary: string;
} {
  const { calendar, recentEventCount } = data;
  const total = calendar.totalContributions;
  const activeWeeks = calendar.activeWeeks;
  const streak = calendar.currentStreak;

  // Consistency (up to 45 pts): 52 weeks in a year
  const consistencyScore = Math.min(45, (activeWeeks / 42) * 45);
  // Volume (up to 30 pts)
  const volumeScore = Math.min(30, (Math.log10(total + 1) / 3.2) * 30);
  // Recency & streak (up to 25 pts)
  const streakScore = Math.min(15, (streak / 21) * 15);
  const recentScore = Math.min(10, (recentEventCount / 15) * 10);

  const score = Math.round(
    Math.min(100, consistencyScore + volumeScore + streakScore + recentScore)
  );

  const summary =
    score >= 80
      ? `Consistent shipping cadence (${activeWeeks}/52 active weeks, ${total.toLocaleString()} yearly contributions).`
      : score >= 50
      ? `Moderate activity (${activeWeeks}/52 active weeks). Maintaining a steady weekly rhythm will boost signal.`
      : "Sporadic commit history. Even small weekly commits on flagship projects help show momentum.";

  return { score, summary };
}

export function scorePresentation(data: FetchedGitHubData): {
  score: number;
  summary: string;
} {
  const { profile, topRepos } = data;
  let score = 15;

  if (profile.avatarUrl) score += 15;
  if (profile.name && profile.name.trim().length > 1) score += 12;
  if (profile.bio && profile.bio.trim().length > 10) score += 18;
  if (profile.location) score += 8;
  if (profile.blog || profile.twitterUsername) score += 14;
  if (topRepos.some((r) => r.isPinned)) score += 10;
  if (topRepos.every((r) => !/test|untitled|repo1|homework/i.test(r.name))) {
    score += 8;
  }

  const clamped = Math.min(100, score);
  const summary =
    clamped >= 80
      ? "Polished developer profile with complete bio, avatar, external links, and clean repo naming."
      : clamped >= 55
      ? "Decent profile basics, but adding a sharper bio, website/portfolio link, or location completes the picture."
      : "Incomplete profile presentation. Fill out your bio, display name, and website link.";

  return { score: clamped, summary };
}

export function buildFallbackAI(
  data: FetchedGitHubData,
  categories: CategoryScore[],
  totalScore: number,
  topRepoAudits: RepoAudit[]
): AIAnalysisOutput {
  const sortedCats = [...categories].sort((a, b) => b.score - a.score);
  const best = sortedCats[0];
  const worst = sortedCats[sortedCats.length - 1];

  const handle = `@${data.profile.login}`;
  const verdict = getVerdictLabel(totalScore);

  const roastLine =
    totalScore >= 90
      ? `${handle} ships like an entire engineering org. Honestly offensive how clean these repos are.`
      : totalScore >= 75
      ? `Strong engineering signals from ${handle}, though your ${worst.label.toLowerCase()} is leaving easy points on the table.`
      : totalScore >= 50
      ? `${handle} clearly writes real code, but recruiters bouncing in 7 seconds won't see it without better READMEs.`
      : `${handle} is treating GitHub like a private hard drive. Time for a serious README & repo glow-up.`;

  const summary = `${verdict}: ${best.label} leads at ${best.score}/100, while ${worst.label} (${worst.score}/100) is your biggest bottleneck.`;

  const strengths = sortedCats.slice(0, 3).map((c) => ({
    title: `Strong ${c.label} (${c.score}/100)`,
    detail: c.summary,
  }));
  strengths.push({
    title: `${data.profile.publicRepos} Public Repositories`,
    detail: `Primary stack led by ${data.languages[0]?.name || "diverse tooling"} with ${data.calendar.totalContributions.toLocaleString()} annual contributions.`,
  });

  const weaknesses = sortedCats
    .slice()
    .reverse()
    .filter((c) => c.score < 90)
    .slice(0, 3)
    .map((c) => ({
      title: `${c.label} needs polish (${c.score}/100)`,
      detail: c.summary,
    }));
  if (weaknesses.length < 3) {
    weaknesses.push({
      title: "Add interactive architecture diagrams",
      detail:
        "Even top-scoring repos convert more contributors with a Mermaid or SVG system diagram.",
    });
  }
  if (weaknesses.length < 3) {
    weaknesses.push({
      title: "Highlight live demo links above the fold",
      detail:
        "Place hosted sandbox or live preview links in the first 3 lines of your flagship READMEs.",
    });
  }
  if (topRepoAudits[0] && topRepoAudits[0].readmeScore < 85) {
    weaknesses.push({
      title: `${topRepoAudits[0].name} README gaps`,
      detail: topRepoAudits[0].roastNote,
    });
  } else {
    weaknesses.push({
      title: "Visual onboarding opportunities",
      detail: "Adding architecture diagrams or demo GIFs to top repos increases star conversion.",
    });
  }

  const quickWins = [
    {
      title: "Add a crisp hero README with screenshots & quickstart",
      target: topRepoAudits[0]?.name || "Flagship repo",
      estimatedPoints: 6,
    },
    {
      title: "Create or tighten your username/username Profile README",
      target: `${data.profile.login}/${data.profile.login}`,
      estimatedPoints: 5,
    },
    {
      title: "Add repo descriptions, topics, and OSI licenses",
      target: "Top 6 public repos",
      estimatedPoints: 4,
    },
    {
      title: "Pin your 6 strongest original projects",
      target: "GitHub Profile",
      estimatedPoints: 3,
    },
  ];

  return {
    roastLine,
    summary,
    archetype:
      data.languages[0]?.name
        ? `${data.languages[0].name} Builder`
        : "Full-Stack Engineer",
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    quickWins,
    repoNotes: topRepoAudits.map((r) => ({
      repoName: r.name,
      roastNote: r.roastNote,
      suggestions: r.suggestions,
    })),
  };
}

export function computeDeterministicScores(data: FetchedGitHubData): {
  totalScore: number;
  tierGrade: string;
  verdictLabel: string;
  percentile: number;
  categories: CategoryScore[];
  topRepos: RepoAudit[];
} {
  const profileReadmeRes = scoreProfileReadme(data.profileReadme);
  const repoQualityRes = scoreRepoQuality(data.repos);
  const topRepos = data.topRepos.map(evaluateRepoReadme);
  const readmeAvg =
    topRepos.length > 0
      ? Math.round(
          topRepos.reduce((acc, r) => acc + r.readmeScore, 0) / topRepos.length
        )
      : 15;
  const readmeQualitySummary =
    readmeAvg >= 80
      ? "Top repositories feature clear quickstarts, usage snippets, and strong structure."
      : readmeAvg >= 55
      ? "Good installation basics, but top repos need visuals, live links, or clearer usage examples."
      : "Most top repositories lack structured READMEs, visuals, or quickstart commands.";

  const activityRes = scoreActivity(data);
  const presentationRes = scorePresentation(data);

  const categories: CategoryScore[] = [
    {
      key: "profileReadme",
      label: "Profile README",
      weight: 20,
      score: profileReadmeRes.score,
      grade: getTierGrade(profileReadmeRes.score),
      metricLabel: "Readability",
      summary: profileReadmeRes.summary,
    },
    {
      key: "repoQuality",
      label: "Repo Quality",
      weight: 25,
      score: repoQualityRes.score,
      grade: getTierGrade(repoQualityRes.score),
      metricLabel: "Standards",
      summary: repoQualityRes.summary,
    },
    {
      key: "readmeQuality",
      label: "README Depth",
      weight: 25,
      score: readmeAvg,
      grade: getTierGrade(readmeAvg),
      metricLabel: "Clarity",
      summary: readmeQualitySummary,
    },
    {
      key: "activity",
      label: "Activity Cadence",
      weight: 15,
      score: activityRes.score,
      grade: getTierGrade(activityRes.score),
      metricLabel: "Momentum",
      summary: activityRes.summary,
    },
    {
      key: "presentation",
      label: "Presentation",
      weight: 15,
      score: presentationRes.score,
      grade: getTierGrade(presentationRes.score),
      metricLabel: "Branding",
      summary: presentationRes.summary,
    },
  ];

  const totalScore = Math.round(
    categories.reduce((sum, cat) => sum + cat.score * (cat.weight / 100), 0)
  );

  return {
    totalScore,
    tierGrade: getTierGrade(totalScore),
    verdictLabel: getVerdictLabel(totalScore),
    percentile: getPercentile(totalScore),
    categories,
    topRepos,
  };
}
