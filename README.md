# RepoRoast

Free AI-powered GitHub profile and README analyzer. Paste any public GitHub username and get a deterministic 0–100 score, brutal-yet-constructive feedback, per-repo README grades (A+ to F), AI-improved README generation, head-to-head profile comparisons, and a 1200×630 Open Graph share card.

## Features
- **Deterministic Scoring Engine (`src/lib/scoring.ts`)**: Unit-tested 0–100 scoring across 5 weighted pillars:
  - Profile README (20%)
  - Repo Quality (25%)
  - README Depth (25%)
  - Activity Cadence (15%)
  - Presentation (15%)
- **Live SSE Analysis (`/analyze/[username]`)**: Streams step-by-step progress to the terminal-style loading screen.
- **Results Dashboard (`/u/[username]`)**: Animated score badge, 5 category cards, strengths, needs work, quick wins, top repos table with README grades, 12-month black & lime contribution heatmap, and language distribution.
- **README Review (`/u/[username]/repo/[repo]`)**: Safe markdown preview (`react-markdown`), 9-point inspection checklist, and AI-improved README generator with one-click copy.
- **Share Studio (`/u/[username]/share` & `/api/og/[username]`)**: Dynamic 1200×630 PNG via `@vercel/og`, theme switcher (Midnight, Ivory, Neon Lime), LinkedIn & X share links, README embed snippet, and QR code.
- **Compare Profiles (`/compare` & `/compare/[a]/[b]`)**: Head-to-head developer battle with category winners and shareable URLs.
- **Demo Mode**: Works out of the box with zero API keys using realistic mock profiles (`torvalds`, `alexdev`, `elena-codes`, or any username).

## Tech Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- Framer Motion, Lucide React, `react-markdown`, `zod`, `qrcode.react`
- GitHub REST & GraphQL APIs
- Google Gemini (`@google/generative-ai`) with Groq swap-in support (`src/lib/ai.ts`)
- Upstash Redis (`@upstash/redis`, `@upstash/ratelimit`) with automatic in-memory fallback
- `@vercel/og` & `@vercel/analytics`

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables (optional — app runs in Demo Mode without keys):
   ```bash
   cp .env.example .env.local
   ```
   - `GITHUB_TOKEN`: GitHub Personal Access Token (public read-only)
   - `GEMINI_API_KEY`: Google Gemini API key (free tier from Google AI Studio)
   - `AI_PROVIDER`: `gemini` (default) or `groq` (requires `GROQ_API_KEY`)
   - `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`: Optional 24h cache & per-IP rate limiting

3. Run development server:
   ```bash
   npm run dev
   ```

4. Run unit tests, build, and lint:
   ```bash
   npm test
   npm run build
   npm run lint
   ```

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add your environment variables (`GITHUB_TOKEN`, `GEMINI_API_KEY`, optional Upstash keys, `NEXT_PUBLIC_APP_URL`).
4. Deploy. All routes are serverless-ready on Vercel's free tier.
