import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import {
  AIAnalysisSchema,
  type AIAnalysisOutput,
  type CategoryScore,
  type FetchedGitHubData,
  type RepoAudit,
} from "@/types/roast";
import { buildFallbackAI } from "@/lib/scoring";

export function isAIDemoMode(): boolean {
  const provider = process.env.AI_PROVIDER || "gemini";
  if (provider === "groq") {
    return !process.env.GROQ_API_KEY;
  }
  return !process.env.GEMINI_API_KEY;
}

async function callProviderJSON(prompt: string): Promise<string | null> {
  const provider = process.env.AI_PROVIDER || "gemini";

  if (provider === "groq" && process.env.GROQ_API_KEY) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are RepoRoast, a witty, sharp, constructive senior engineering recruiter and code reviewer. Always respond with valid JSON matching the requested schema.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.6,
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return json.choices?.[0]?.message?.content ?? null;
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) return null;

  const genAI = new GoogleGenerativeAI(geminiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.6,
    },
  });

  const result = await Promise.race([
    model.generateContent(prompt),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("AI request timeout")), 8000)
    ),
  ]);
  return result.response.text();
}

export async function generateProfileAIInsights(
  data: FetchedGitHubData,
  categories: CategoryScore[],
  totalScore: number,
  topRepos: RepoAudit[]
): Promise<AIAnalysisOutput> {
  const fallback = buildFallbackAI(data, categories, totalScore, topRepos);
  if (isAIDemoMode()) {
    return fallback;
  }

  try {
    const prompt = `Analyze this GitHub profile and return a JSON object with this exact structure:
{
  "roastLine": "1-2 sentence witty, sharp, constructive roast quote about their GitHub",
  "summary": "2 sentence executive recruiter summary",
  "archetype": "2-4 word developer archetype e.g. 'Systems Architect'",
  "strengths": [{ "title": "short title", "detail": "1 sentence" }],
  "weaknesses": [{ "title": "short title", "detail": "1 sentence" }],
  "quickWins": [{ "title": "actionable fix", "target": "repo or profile", "estimatedPoints": 4 }],
  "repoNotes": [{ "repoName": "name", "roastNote": "1 sentence critique", "suggestions": ["specific tip 1", "specific tip 2"] }]
}

Profile: @${data.profile.login} (${data.profile.name || "No display name"})
Bio: ${data.profile.bio || "None"}
Public Repos: ${data.profile.publicRepos}
Followers: ${data.profile.followers}
Total Score (deterministic): ${totalScore}/100
Categories: ${categories.map((c) => `${c.label}: ${c.score}/100`).join(", ")}
Top Languages: ${data.languages.map((l) => `${l.name} ${l.percentage}%`).join(", ")}
Top Repos: ${topRepos
      .map(
        (r) =>
          `${r.name} (${r.stars}★, ${r.language || "Unknown"}, README grade ${
            r.readmeGrade
          })`
      )
      .join("; ")}
`;

    const raw = await callProviderJSON(prompt);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validated = AIAnalysisSchema.safeParse(parsed);
    if (!validated.success) {
      return fallback;
    }
    return validated.data;
  } catch {
    return fallback;
  }
}

const ImprovedReadmeSchema = z.object({
  markdown: z.string().min(50),
});

export async function generateImprovedReadme(
  repoName: string,
  description: string | null,
  language: string | null,
  currentReadme: string | null
): Promise<string> {
  const fallbackMarkdown = `# ${repoName}

${description || `A modern ${language || "software"} project built for speed and developer ergonomics.`}

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Why ${repoName}?
- Clean, modular architecture built with ${language || "modern tooling"}
- Zero-config quickstart and reproducible local setup
- Production-ready defaults and clear API boundaries

## Installation

\`\`\`bash
git clone https://github.com/username/${repoName}.git
cd ${repoName}
# Install dependencies for ${language || "your stack"}
\`\`\`

## Quickstart

\`\`\`${(language || "bash").toLowerCase()}
// Initialize and run ${repoName}
\`\`\`

## Tech Stack
- **Core:** ${language || "TypeScript"}
- **Tooling:** Automated CI, linting, and unit tests

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.

## License
Distributed under the MIT License.`;

  if (isAIDemoMode()) {
    return fallbackMarkdown;
  }

  try {
    const prompt = `Rewrite and improve the GitHub README.md for repository "${repoName}" (${
      language || "Unknown language"
    }).
Description: ${description || "None"}
Current README excerpt: ${(currentReadme || "Empty").slice(0, 3000)}

Return JSON: { "markdown": "..." }
Include: Title, badges placeholder, clear 1-sentence value prop, Features, Installation, Usage code block, Tech Stack, Contributing, License. Do not use raw HTML tags.`;

    const raw = await callProviderJSON(prompt);
    if (!raw) return fallbackMarkdown;
    const validated = ImprovedReadmeSchema.safeParse(JSON.parse(raw));
    return validated.success ? validated.data.markdown : fallbackMarkdown;
  } catch {
    return fallbackMarkdown;
  }
}
