import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/cache";
import { runCompareAnalysis } from "@/lib/analyzer";
import { GitHubApiError } from "@/lib/github";
import { parseGitHubUsername } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const rawA = req.nextUrl.searchParams.get("a") || "";
  const rawB = req.nextUrl.searchParams.get("b") || "";

  const parsedA = parseGitHubUsername(rawA);
  const parsedB = parseGitHubUsername(rawB);

  if (!parsedA.valid || !parsedB.valid) {
    return NextResponse.json(
      {
        error: parsedA.error || parsedB.error || "Invalid usernames provided.",
        code: "BAD_REQUEST",
      },
      { status: 400 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anonymous";

  const rl = await checkRateLimit(`compare:${ip}`);
  if (!rl.success) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please try again shortly.", code: "RATE_LIMIT" },
      { status: 429 }
    );
  }

  try {
    const compare = await runCompareAnalysis(parsedA.username, parsedB.username);
    return NextResponse.json(compare, { status: 200 });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.status }
      );
    }
    return NextResponse.json(
      { error: "Failed to compare profiles.", code: "API_ERROR" },
      { status: 500 }
    );
  }
}
