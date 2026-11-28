import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/cache";
import { generateImprovedReadme } from "@/lib/ai";

const ImproveRequestSchema = z.object({
  repoName: z.string().min(1).max(120),
  description: z.string().max(500).nullable().optional(),
  language: z.string().max(60).nullable().optional(),
  currentReadme: z.string().max(25000).nullable().optional(),
});

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anonymous";

  const rl = await checkRateLimit(`improve:${ip}`);
  if (!rl.success) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again shortly.", code: "RATE_LIMIT" },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = ImproveRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request payload.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const markdown = await generateImprovedReadme(
    parsed.data.repoName,
    parsed.data.description ?? null,
    parsed.data.language ?? null,
    parsed.data.currentReadme ?? null
  );

  return NextResponse.json({ markdown }, { status: 200 });
}
