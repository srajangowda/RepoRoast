import { z } from "zod";

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitterUsername: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  createdAt: string;
  htmlUrl: string;
}

export interface GitHubRepo {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  watchersCount: number;
  topics: string[];
  license: string | null;
  fork: boolean;
  archived: boolean;
  pushedAt: string;
  updatedAt: string;
  size: number;
  isPinned?: boolean;
  readmeContent: string | null;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendar {
  totalContributions: number;
  currentStreak: number;
  activeWeeks: number;
  days: ContributionDay[];
}

export interface LanguageStat {
  name: string;
  bytes: number;
  percentage: number;
  color: string;
}

export interface FetchedGitHubData {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  topRepos: GitHubRepo[];
  profileReadme: string | null;
  languages: LanguageStat[];
  calendar: ContributionCalendar;
  recentEventCount: number;
  isDemo: boolean;
}

export interface ReadmeChecklistItem {
  id: string;
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  pointsImpact: number;
}

export interface RepoAudit {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  watchers: number;
  pushedAt: string;
  readmeContent: string | null;
  readmeScore: number;
  readmeGrade: string;
  roastNote: string;
  checklist: ReadmeChecklistItem[];
  suggestions: string[];
}

export interface CategoryScore {
  key:
    | "profileReadme"
    | "repoQuality"
    | "readmeQuality"
    | "activity"
    | "presentation";
  label: string;
  weight: number;
  score: number;
  grade: string;
  metricLabel: string;
  summary: string;
}

export const AIInsightItemSchema = z.object({
  title: z.string(),
  detail: z.string(),
});

export const AIQuickWinSchema = z.object({
  title: z.string(),
  target: z.string(),
  estimatedPoints: z.number().int().min(1).max(15),
});

export const AIRepoNoteSchema = z.object({
  repoName: z.string(),
  roastNote: z.string(),
  suggestions: z.array(z.string()).min(1).max(5),
});

export const AIAnalysisSchema = z.object({
  roastLine: z.string(),
  summary: z.string(),
  archetype: z.string(),
  strengths: z.array(AIInsightItemSchema).min(2).max(5),
  weaknesses: z.array(AIInsightItemSchema).min(2).max(5),
  quickWins: z.array(AIQuickWinSchema).min(2).max(5),
  repoNotes: z.array(AIRepoNoteSchema).optional().default([]),
});

export type AIAnalysisOutput = z.infer<typeof AIAnalysisSchema>;

export interface RoastReport {
  id: string;
  username: string;
  generatedAt: string;
  isDemo: boolean;
  totalScore: number;
  tierGrade: string;
  verdictLabel: string;
  percentile: number;
  profile: GitHubProfile;
  categories: CategoryScore[];
  ai: AIAnalysisOutput;
  topRepos: RepoAudit[];
  languages: LanguageStat[];
  calendar: ContributionCalendar;
  totalCommitsAnalyzed: number;
}

export interface CompareReport {
  a: RoastReport;
  b: RoastReport;
  winner: "a" | "b" | "tie";
  pointSpread: number;
  aiSummary: string;
  categoryWinners: Record<
    CategoryScore["key"],
    { winner: "a" | "b" | "tie"; diff: number; reason: string }
  >;
}
