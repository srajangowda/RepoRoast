import { describe, expect, it } from "vitest";
import {
  computeDeterministicScores,
  evaluateRepoReadme,
  getVerdictLabel,
  scoreProfileReadme,
} from "./scoring";
import type { FetchedGitHubData, GitHubRepo } from "@/types/roast";

function makeRepo(overrides: Partial<GitHubRepo> = {}): GitHubRepo {
  return {
    name: "awesome-cli",
    fullName: "dev/awesome-cli",
    description: "A fast CLI tool for developer productivity and workflows.",
    htmlUrl: "https://github.com/dev/awesome-cli",
    homepage: "https://awesome-cli.dev",
    language: "TypeScript",
    stargazersCount: 120,
    forksCount: 14,
    watchersCount: 120,
    topics: ["cli", "typescript", "devtools"],
    license: "MIT",
    fork: false,
    archived: false,
    pushedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    size: 500,
    isPinned: true,
    readmeContent: `# awesome-cli

A fast CLI tool for developer productivity and workflows.

![Demo](https://example.com/demo.gif)

## Features & Tech Stack
Built with TypeScript and Node.js.

## Installation
\`\`\`bash
npm install -g awesome-cli
\`\`\`

## Usage
\`\`\`ts
import { run } from "awesome-cli";
run();
\`\`\`

## Contributing
PRs welcome!

## License
MIT`,
    ...overrides,
  };
}

describe("scoring engine", () => {
  it("maps score ranges to verdict labels", () => {
    expect(getVerdictLabel(95)).toBe("Hiring magnet");
    expect(getVerdictLabel(90)).toBe("Hiring magnet");
    expect(getVerdictLabel(82)).toBe("Recruiter ready");
    expect(getVerdictLabel(75)).toBe("Recruiter ready");
    expect(getVerdictLabel(60)).toBe("Getting there");
    expect(getVerdictLabel(49)).toBe("Needs a glow up");
  });

  it("scores a missing profile README low and a complete one high", () => {
    expect(scoreProfileReadme(null).score).toBeLessThan(25);
    const rich = scoreProfileReadme(
      `# Hi, I'm Alex\nI'm a Staff Engineer building Rust & TypeScript tools.\n![Stats](https://img.shields.io/badge/rust-ok-green)\n## Featured Projects\nCheck https://github.com/alex/core\nContact me on https://x.com/alex`
    );
    expect(rich.score).toBeGreaterThanOrEqual(85);
  });

  it("grades a complete README as A+ and an empty README as F", () => {
    const good = evaluateRepoReadme(makeRepo());
    expect(good.readmeScore).toBe(100);
    expect(good.readmeGrade).toBe("A+");

    const empty = evaluateRepoReadme(
      makeRepo({ readmeContent: null, homepage: null, license: null })
    );
    expect(empty.readmeScore).toBe(10);
    expect(empty.readmeGrade).toBe("F");
  });

  it("computes weighted 0-100 total across all 5 categories", () => {
    const repo = makeRepo();
    const data: FetchedGitHubData = {
      profile: {
        login: "alexdev",
        name: "Alex Rivera",
        avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
        bio: "Staff Systems Architect building distributed tools.",
        company: "CloudScale",
        location: "San Francisco",
        blog: "https://alex.dev",
        twitterUsername: "alexdev",
        followers: 1200,
        following: 80,
        publicRepos: 24,
        createdAt: "2018-01-01T00:00:00Z",
        htmlUrl: "https://github.com/alexdev",
      },
      repos: [repo, makeRepo({ name: "hyper-kv", fullName: "dev/hyper-kv" })],
      topRepos: [repo],
      profileReadme:
        "# Hi, I'm Alex\nBuilding Rust & TypeScript systems. ![badge](https://img.shields.io/badge/hi-1-green) https://alex.dev Contact me on LinkedIn. Featured Projects.",
      languages: [
        { name: "TypeScript", bytes: 100000, percentage: 70, color: "#3178C6" },
        { name: "Rust", bytes: 42000, percentage: 30, color: "#DEA584" },
      ],
      calendar: {
        totalContributions: 1400,
        currentStreak: 25,
        activeWeeks: 46,
        days: [],
      },
      recentEventCount: 20,
      isDemo: false,
    };

    const result = computeDeterministicScores(data);
    expect(result.totalScore).toBeGreaterThanOrEqual(90);
    expect(result.verdictLabel).toBe("Hiring magnet");
    expect(result.categories).toHaveLength(5);
    const weightSum = result.categories.reduce((s, c) => s + c.weight, 0);
    expect(weightSum).toBe(100);
  });
});
