import { getMockGitHubData } from "@/lib/mock";
import type {
  ContributionCalendar,
  ContributionDay,
  FetchedGitHubData,
  GitHubProfile,
  GitHubRepo,
  LanguageStat,
} from "@/types/roast";

export class GitHubApiError extends Error {
  status: number;
  code: "NOT_FOUND" | "RATE_LIMIT" | "TOO_FEW_REPOS" | "API_ERROR";

  constructor(
    message: string,
    status: number,
    code: GitHubApiError["code"]
  ) {
    super(message);
    this.name = "GitHubApiError";
    this.status = status;
    this.code = code;
  }
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#f1e05a",
  Rust: "#DEA584",
  Go: "#00ADD8",
  Python: "#3572A5",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Ruby: "#701516",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
};

export function isGitHubDemoMode(): boolean {
  return !process.env.GITHUB_TOKEN;
}

async function ghFetch<T>(url: string, token: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "RepoRoast-App",
    },
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new GitHubApiError("GitHub user not found.", 404, "NOT_FOUND");
  }
  if (res.status === 403 || res.status === 429) {
    const remaining = res.headers.get("x-ratelimit-remaining");
    if (remaining === "0" || res.status === 429) {
      throw new GitHubApiError(
        "GitHub API rate limit reached. Please try again in a few minutes.",
        429,
        "RATE_LIMIT"
      );
    }
  }
  if (!res.ok) {
    throw new GitHubApiError(
      `GitHub API responded with status ${res.status}`,
      res.status,
      "API_ERROR"
    );
  }
  return (await res.json()) as T;
}

async function fetchReadmeContent(
  owner: string,
  repo: string,
  token: string
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/readme`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.raw+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "RepoRoast-App",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const text = await res.text();
    return text.slice(0, 18000);
  } catch {
    return null;
  }
}

async function fetchGraphQLMetadata(
  username: string,
  token: string
): Promise<{
  pinnedNames: Set<string>;
  calendar: ContributionCalendar;
}> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "RepoRoast-App",
      },
      body: JSON.stringify({ query, variables: { login: username } }),
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        pinnedNames: new Set(),
        calendar: {
          totalContributions: 0,
          currentStreak: 0,
          activeWeeks: 0,
          days: [],
        },
      };
    }

    const json = (await res.json()) as {
      data?: {
        user?: {
          pinnedItems?: { nodes?: Array<{ name?: string }> };
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions: number;
              weeks: Array<{
                contributionDays: Array<{
                  date: string;
                  contributionCount: number;
                  contributionLevel: string;
                }>;
              }>;
            };
          };
        };
      };
    };

    const user = json.data?.user;
    const pinnedNames = new Set<string>(
      (user?.pinnedItems?.nodes || [])
        .map((n) => n.name)
        .filter((n): n is string => Boolean(n))
    );

    const cal = user?.contributionsCollection?.contributionCalendar;
    const days: ContributionDay[] = [];
    let activeWeeks = 0;

    for (const week of cal?.weeks || []) {
      let weekTotal = 0;
      for (const day of week.contributionDays) {
        weekTotal += day.contributionCount;
        const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
          NONE: 0,
          FIRST_QUARTILE: 1,
          SECOND_QUARTILE: 2,
          THIRD_QUARTILE: 3,
          FOURTH_QUARTILE: 4,
        };
        days.push({
          date: day.date,
          count: day.contributionCount,
          level: levelMap[day.contributionLevel] ?? 0,
        });
      }
      if (weekTotal > 0) activeWeeks += 1;
    }

    // Compute current streak from end
    let currentStreak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) {
        currentStreak += 1;
      } else if (i < days.length - 1) {
        break;
      }
    }

    return {
      pinnedNames,
      calendar: {
        totalContributions: cal?.totalContributions ?? 0,
        currentStreak,
        activeWeeks,
        days,
      },
    };
  } catch {
    return {
      pinnedNames: new Set(),
      calendar: {
        totalContributions: 0,
        currentStreak: 0,
        activeWeeks: 0,
        days: [],
      },
    };
  }
}

export async function fetchGitHubProfileData(
  username: string
): Promise<FetchedGitHubData> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    // Demo Mode: allow simulated 404/429/422 test handles if explicitly requested
    if (username.toLowerCase() === "ghost_user_99") {
      throw new GitHubApiError("GitHub user not found.", 404, "NOT_FOUND");
    }
    return getMockGitHubData(username);
  }

  interface RawUser {
    login: string;
    name: string | null;
    avatar_url: string;
    bio: string | null;
    company: string | null;
    location: string | null;
    blog: string | null;
    twitter_username: string | null;
    followers: number;
    following: number;
    public_repos: number;
    created_at: string;
    html_url: string;
  }

  interface RawRepo {
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    watchers_count: number;
    topics?: string[];
    license: { spdx_id?: string; name?: string } | null;
    fork: boolean;
    archived: boolean;
    pushed_at: string;
    updated_at: string;
    size: number;
  }

  const [rawUser, rawRepos, graphql, events] = await Promise.all([
    ghFetch<RawUser>(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      token
    ),
    ghFetch<RawRepo[]>(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=100&sort=updated`,
      token
    ),
    fetchGraphQLMetadata(username, token),
    ghFetch<unknown[]>(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/events/public?per_page=30`,
      token
    ).catch(() => []),
  ]);

  const nonForks = rawRepos.filter((r) => !r.fork);
  if (rawUser.public_repos < 1 || nonForks.length === 0) {
    throw new GitHubApiError(
      "This profile has too few public original repositories to generate a meaningful score.",
      422,
      "TOO_FEW_REPOS"
    );
  }

  const profile: GitHubProfile = {
    login: rawUser.login,
    name: rawUser.name,
    avatarUrl: rawUser.avatar_url,
    bio: rawUser.bio,
    company: rawUser.company,
    location: rawUser.location,
    blog: rawUser.blog,
    twitterUsername: rawUser.twitter_username,
    followers: rawUser.followers,
    following: rawUser.following,
    publicRepos: rawUser.public_repos,
    createdAt: rawUser.created_at,
    htmlUrl: rawUser.html_url,
  };

  // Sort non-fork repos by stars desc, then recent activity
  const sortedNonForks = [...nonForks].sort((a, b) => {
    if (b.stargazers_count !== a.stargazers_count) {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
  });

  const top6Raw = sortedNonForks.slice(0, 6);

  const [profileReadme, ...topReadmes] = await Promise.all([
    fetchReadmeContent(rawUser.login, rawUser.login, token),
    ...top6Raw.map((r) => fetchReadmeContent(rawUser.login, r.name, token)),
  ]);

  const readmeMap = new Map<string, string | null>();
  top6Raw.forEach((r, idx) => {
    readmeMap.set(r.name, topReadmes[idx] ?? null);
  });

  const mapRepo = (r: RawRepo): GitHubRepo => ({
    name: r.name,
    fullName: r.full_name,
    description: r.description,
    htmlUrl: r.html_url,
    homepage: r.homepage,
    language: r.language,
    stargazersCount: r.stargazers_count,
    forksCount: r.forks_count,
    watchersCount: r.watchers_count,
    topics: r.topics || [],
    license: r.license?.spdx_id || r.license?.name || null,
    fork: r.fork,
    archived: r.archived,
    pushedAt: r.pushed_at,
    updatedAt: r.updated_at,
    size: r.size,
    isPinned: graphql.pinnedNames.has(r.name),
    readmeContent: readmeMap.get(r.name) ?? null,
  });

  const repos = rawRepos.map(mapRepo);
  const topRepos = top6Raw.map(mapRepo);

  // Aggregate language stats by repo size weighted by primary language
  const langBytes = new Map<string, number>();
  for (const r of nonForks) {
    if (r.language) {
      langBytes.set(
        r.language,
        (langBytes.get(r.language) ?? 0) + Math.max(10, r.size) * 1024
      );
    }
  }
  const totalBytes = Array.from(langBytes.values()).reduce((a, b) => a + b, 0);
  const languages: LanguageStat[] = Array.from(langBytes.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: totalBytes > 0 ? Math.round((bytes / totalBytes) * 100) : 0,
      color: LANGUAGE_COLORS[name] || "#76777b",
    }));

  return {
    profile,
    repos,
    topRepos,
    profileReadme,
    languages,
    calendar: graphql.calendar,
    recentEventCount: Array.isArray(events) ? events.length : 0,
    isDemo: false,
  };
}
