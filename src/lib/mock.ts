import type {
  ContributionCalendar,
  ContributionDay,
  FetchedGitHubData,
  GitHubRepo,
} from "@/types/roast";

function buildMockCalendar(seed: number, total: number, streak: number): ContributionCalendar {
  const days: ContributionDay[] = [];
  const now = new Date();
  for (let i = 363; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000);
    const val = (i * 7 + seed * 13) % 11;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;
    if (val >= 9) {
      level = 4;
      count = 9;
    } else if (val >= 7) {
      level = 3;
      count = 5;
    } else if (val >= 5) {
      level = 2;
      count = 3;
    } else if (val >= 3) {
      level = 1;
      count = 1;
    }
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return {
    totalContributions: total,
    currentStreak: streak,
    activeWeeks: Math.min(52, Math.max(24, Math.round(total / 30))),
    days,
  };
}

const NEXUS_README = `# nexus-core

[![CI](https://img.shields.io/badge/build-passing-brightgreen)]()
[![Crates.io](https://img.shields.io/badge/crates.io-v0.4.2-orange)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)]()

A blazingly fast, asynchronous distributed memory cache and key-value storage engine engineered natively in Rust for high-throughput microservices.

## Features
- **Sub-millisecond latency**: Zero-copy serialization backed by Cap'n Proto.
- **Adaptive Partitioning**: Ring hash topology with dynamic node rebalancing.
- **WAL Durability**: Asynchronous Write-Ahead Logging to NVMe blocks.
- **Lock-Free Reads**: RCU (Read-Copy-Update) primitives for ultra-dense concurrent access.

## Architecture
The engine relies on a split consensus plane. Nodes publish heartbeats via SWAP-Gossip while client requests bypass coordination via partitioned direct-hash rings.

## Benchmarks (Criterion 0.5)
| Engine | Pipeline (100 cmds) | 99.9th Latency | Throughput |
|---|---|---|---|
| nexus-core | 1.12 ms | 142 us | 1.82M ops/s |
| Redis | 4.80 ms | 890 us | 320K ops/s |

## Installation
\`\`\`bash
cargo install --locked nexus-core
\`\`\`

## Quickstart
\`\`\`rust
use nexus_core::{Client, Config, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let client = Client::connect("127.0.0.1:9099", Config::default()).await?;
  client.put("user:109", b"authenticated").await?;
  Ok(())
}
\`\`\`

## Contributing
PRs welcome. Run \`cargo test --all\` before pushing commits.

## License
MIT`;

const MOCK_PROFILES: Record<string, FetchedGitHubData> = {
  alexdev: {
    profile: {
      login: "alexdev",
      name: "Alex Rivera",
      avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
      bio: "Staff Systems Architect & OSS maintainer. Building high-throughput Rust distributed systems and developer tooling.",
      company: "CloudScale",
      location: "San Francisco, CA",
      blog: "https://alexrivera.dev",
      twitterUsername: "alexdev",
      followers: 3420,
      following: 1200,
      publicRepos: 42,
      createdAt: "2017-04-12T00:00:00Z",
      htmlUrl: "https://github.com/alexdev",
    },
    profileReadme: `# Hi, I'm Alex Rivera
Staff Systems Architect building distributed Rust & Go infrastructure.
![Stats](https://img.shields.io/badge/Rust-Systems-black)
## Featured Projects
- nexus-core: Lock-free distributed memory cache
- hyper-kv: Raft-backed storage engine
Reach out at https://alexrivera.dev or https://x.com/alexdev`,
    repos: [
      {
        name: "nexus-core",
        fullName: "alexdev/nexus-core",
        description: "Blazingly fast async distributed memory cache in Rust.",
        htmlUrl: "https://github.com/alexdev/nexus-core",
        homepage: "https://nexus-core.dev",
        language: "Rust",
        stargazersCount: 2840,
        forksCount: 342,
        watchersCount: 180,
        topics: ["rust", "distributed-systems", "cache"],
        license: "MIT",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
        size: 4800,
        isPinned: true,
        readmeContent: NEXUS_README,
      },
      {
        name: "hyper-kv",
        fullName: "alexdev/hyper-kv",
        description: "Raft-consensus key-value store with Docker compose harness.",
        htmlUrl: "https://github.com/alexdev/hyper-kv",
        homepage: null,
        language: "Go",
        stargazersCount: 1120,
        forksCount: 95,
        watchersCount: 64,
        topics: ["go", "raft", "database"],
        license: "Apache-2.0",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
        size: 3200,
        isPinned: true,
        readmeContent: `# hyper-kv\n\nRaft-consensus key-value store in Go.\n\n![Architecture](https://example.com/arch.png)\n\n## Install\n\`\`\`bash\ngo install github.com/alexdev/hyper-kv@latest\n\`\`\`\n\n## Usage\n\`\`\`bash\nhyper-kv --cluster 3\n\`\`\`\n\n## License\nApache-2.0`,
      },
      {
        name: "distributed-queue",
        fullName: "alexdev/distributed-queue",
        description: "TypeScript worker queue with backpressure and retries.",
        htmlUrl: "https://github.com/alexdev/distributed-queue",
        homepage: null,
        language: "TypeScript",
        stargazersCount: 410,
        forksCount: 38,
        watchersCount: 22,
        topics: ["typescript", "queue"],
        license: "MIT",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 24 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 24 * 86400000).toISOString(),
        size: 1200,
        isPinned: true,
        readmeContent: `# distributed-queue\n\nTypeScript worker queue.\n\n## Install\n\`\`\`bash\nnpm i distributed-queue\n\`\`\`\n\n## License\nMIT`,
      },
      {
        name: "dotfiles",
        fullName: "alexdev/dotfiles",
        description: "Neovim, tmux, and zsh configs for macOS and Linux.",
        htmlUrl: "https://github.com/alexdev/dotfiles",
        homepage: null,
        language: "Shell",
        stargazersCount: 185,
        forksCount: 19,
        watchersCount: 12,
        topics: ["dotfiles", "neovim"],
        license: "MIT",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 40 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 40 * 86400000).toISOString(),
        size: 420,
        isPinned: false,
        readmeContent: `# dotfiles\n\nMy terminal setup.\n\n\`\`\`bash\ncurl -fsSL https://example.com/install.sh | bash\n\`\`\``,
      },
    ],
    topRepos: [],
    languages: [
      { name: "Rust", bytes: 420200, percentage: 52, color: "#DEA584" },
      { name: "Go", bytes: 210800, percentage: 26, color: "#00ADD8" },
      { name: "TypeScript", bytes: 114300, percentage: 14, color: "#3178C6" },
      { name: "Python", bytes: 64800, percentage: 8, color: "#3572A5" },
    ],
    calendar: buildMockCalendar(3, 1480, 42),
    recentEventCount: 18,
    isDemo: true,
  },
  torvalds: {
    profile: {
      login: "torvalds",
      name: "Linus Torvalds",
      avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
      bio: "Creator of Linux and Git.",
      company: "Linux Foundation",
      location: "Portland, OR",
      blog: "",
      twitterUsername: null,
      followers: 225000,
      following: 0,
      publicRepos: 8,
      createdAt: "2011-09-03T15:26:22Z",
      htmlUrl: "https://github.com/torvalds",
    },
    profileReadme: null,
    repos: [
      {
        name: "linux",
        fullName: "torvalds/linux",
        description: "Linux kernel source tree",
        htmlUrl: "https://github.com/torvalds/linux",
        homepage: "https://kernel.org",
        language: "C",
        stargazersCount: 188000,
        forksCount: 55000,
        watchersCount: 8200,
        topics: ["kernel", "linux", "c", "operating-system"],
        license: "GPL-2.0",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        size: 5200000,
        isPinned: true,
        readmeContent: `# Linux kernel\n\nThere are several guides for kernel developers and users. These guides can be rendered in a number of formats, like HTML and PDF. Please read Documentation/admin-guide/README.rst first.\n\nSee https://www.kernel.org/doc/html/latest/ for full documentation.\n\n## License\nGPL-2.0`,
      },
      {
        name: "subsurface-for-dirk",
        fullName: "torvalds/subsurface-for-dirk",
        description: "Divelog program for recreational, tech, and free-divers",
        htmlUrl: "https://github.com/torvalds/subsurface-for-dirk",
        homepage: "https://subsurface-divelog.org",
        language: "C++",
        stargazersCount: 2800,
        forksCount: 410,
        watchersCount: 150,
        topics: ["diving", "cpp"],
        license: "GPL-2.0",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 12 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 12 * 86400000).toISOString(),
        size: 98000,
        isPinned: false,
        readmeContent: `# Subsurface\n\nSubsurface is an open source divelog program.\n\n## License\nGPL-2.0`,
      },
      {
        name: "uemacs",
        fullName: "torvalds/uemacs",
        description: "Random version of microemacs with my private modificatons",
        htmlUrl: "https://github.com/torvalds/uemacs",
        homepage: null,
        language: "C",
        stargazersCount: 1500,
        forksCount: 260,
        watchersCount: 80,
        topics: ["editor", "c"],
        license: null,
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 180 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 180 * 86400000).toISOString(),
        size: 840,
        isPinned: false,
        readmeContent: null,
      },
    ],
    topRepos: [],
    languages: [
      { name: "C", bytes: 920000, percentage: 86, color: "#555555" },
      { name: "C++", bytes: 110000, percentage: 10, color: "#f34b7d" },
      { name: "Shell", bytes: 42000, percentage: 4, color: "#89e051" },
    ],
    calendar: buildMockCalendar(1, 2940, 19),
    recentEventCount: 24,
    isDemo: true,
  },
  "elena-codes": {
    profile: {
      login: "elena-codes",
      name: "Elena Rostova",
      avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
      bio: "Distributed Systems Lead. TypeScript, Rust, and WebAssembly tooling.",
      company: "EdgeMesh",
      location: "Berlin, Germany",
      blog: "https://elena.codes",
      twitterUsername: "elenacodes",
      followers: 5210,
      following: 210,
      publicRepos: 68,
      createdAt: "2016-08-20T00:00:00Z",
      htmlUrl: "https://github.com/elena-codes",
    },
    profileReadme: `# Elena Rostova — Distributed Systems & WASM
![Banner](https://img.shields.io/badge/WASM-Rust-CDF22B)
Building developer-first edge runtimes and zero-latency developer tooling.
## Tech Stack
TypeScript • Rust • WebAssembly • Kubernetes
## Featured Projects
- wasm-edge-router
- mesh-trace
Contact: https://elena.codes • https://x.com/elenacodes`,
    repos: [
      {
        name: "wasm-edge-router",
        fullName: "elena-codes/wasm-edge-router",
        description: "Zero-cold-start HTTP router compiled to WebAssembly.",
        htmlUrl: "https://github.com/elena-codes/wasm-edge-router",
        homepage: "https://wasm-router.dev",
        language: "Rust",
        stargazersCount: 3420,
        forksCount: 210,
        watchersCount: 145,
        topics: ["rust", "wasm", "edge"],
        license: "MIT",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
        size: 3800,
        isPinned: true,
        readmeContent: NEXUS_README.replace(/nexus-core/g, "wasm-edge-router"),
      },
      {
        name: "mesh-trace",
        fullName: "elena-codes/mesh-trace",
        description: "OpenTelemetry flamegraph visualizer for microservices.",
        htmlUrl: "https://github.com/elena-codes/mesh-trace",
        homepage: "https://meshtrace.dev",
        language: "TypeScript",
        stargazersCount: 1790,
        forksCount: 112,
        watchersCount: 74,
        topics: ["typescript", "opentelemetry", "observability"],
        license: "Apache-2.0",
        fork: false,
        archived: false,
        pushedAt: new Date(Date.now() - 6 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 6 * 86400000).toISOString(),
        size: 2600,
        isPinned: true,
        readmeContent: NEXUS_README.replace(/nexus-core/g, "mesh-trace"),
      },
    ],
    topRepos: [],
    languages: [
      { name: "TypeScript", bytes: 440000, percentage: 48, color: "#3178C6" },
      { name: "Rust", bytes: 320000, percentage: 35, color: "#DEA584" },
      { name: "WebAssembly", bytes: 155000, percentage: 17, color: "#654FF0" },
    ],
    calendar: buildMockCalendar(7, 1340, 29),
    recentEventCount: 16,
    isDemo: true,
  },
};

export function getMockGitHubData(username: string): FetchedGitHubData {
  const key = username.toLowerCase();
  const preset = MOCK_PROFILES[key];
  if (preset) {
    return {
      ...preset,
      topRepos: preset.repos.slice(0, 6),
    };
  }

  // Generate realistic deterministic mock data for any arbitrary username
  const hash = key.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const repos: GitHubRepo[] = [
    {
      name: `${key}-core`,
      fullName: `${username}/${key}-core`,
      description: "Core TypeScript & Next.js application starter with strict linting.",
      htmlUrl: `https://github.com/${username}/${key}-core`,
      homepage: `https://${key}.dev`,
      language: "TypeScript",
      stargazersCount: 42 + (hash % 150),
      forksCount: 5 + (hash % 20),
      watchersCount: 8,
      topics: ["typescript", "nextjs", "tailwindcss"],
      license: "MIT",
      fork: false,
      archived: false,
      pushedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      size: 1400,
      isPinned: true,
      readmeContent: NEXUS_README.replace(/nexus-core/g, `${key}-core`),
    },
    {
      name: "api-gateway",
      fullName: `${username}/api-gateway`,
      description: "Lightweight rate-limited REST proxy.",
      htmlUrl: `https://github.com/${username}/api-gateway`,
      homepage: null,
      language: "Go",
      stargazersCount: 18 + (hash % 40),
      forksCount: 3,
      watchersCount: 4,
      topics: ["go", "api"],
      license: "MIT",
      fork: false,
      archived: false,
      pushedAt: new Date(Date.now() - 18 * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 18 * 86400000).toISOString(),
      size: 820,
      isPinned: true,
      readmeContent: `# api-gateway\n\nLightweight rate-limited REST proxy in Go.\n\n## Install\n\`\`\`bash\ngo build ./...\n\`\`\`\n\n## License\nMIT`,
    },
    {
      name: "todo-experiment",
      fullName: `${username}/todo-experiment`,
      description: null,
      htmlUrl: `https://github.com/${username}/todo-experiment`,
      homepage: null,
      language: "JavaScript",
      stargazersCount: 2,
      forksCount: 0,
      watchersCount: 1,
      topics: [],
      license: null,
      fork: false,
      archived: false,
      pushedAt: new Date(Date.now() - 210 * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 210 * 86400000).toISOString(),
      size: 120,
      isPinned: false,
      readmeContent: `# todo-experiment\n\nJust testing things.`,
    },
  ];

  return {
    profile: {
      login: username,
      name: username.charAt(0).toUpperCase() + username.slice(1),
      avatarUrl: `https://avatars.githubusercontent.com/u/${1000 + (hash % 9000)}?v=4`,
      bio: "Software engineer building web apps, APIs, and open-source developer tools.",
      company: null,
      location: "Remote",
      blog: `https://${key}.dev`,
      twitterUsername: key,
      followers: 120 + (hash % 400),
      following: 45,
      publicRepos: 14,
      createdAt: "2020-03-15T00:00:00Z",
      htmlUrl: `https://github.com/${username}`,
    },
    profileReadme: `# Hi, I'm ${username}\nBuilding full-stack TypeScript & Go projects.\n## Tech Stack\nTypeScript, React, Next.js, Go\nhttps://${key}.dev`,
    repos,
    topRepos: repos,
    languages: [
      { name: "TypeScript", bytes: 180000, percentage: 58, color: "#3178C6" },
      { name: "Go", bytes: 92000, percentage: 30, color: "#00ADD8" },
      { name: "JavaScript", bytes: 38000, percentage: 12, color: "#f1e05a" },
    ],
    calendar: buildMockCalendar(hash % 10, 680 + (hash % 500), 12),
    recentEventCount: 10,
    isDemo: true,
  };
}
