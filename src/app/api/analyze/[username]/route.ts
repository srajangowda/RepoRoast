import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/cache";
import { runProfileAnalysis, type AnalysisProgressEvent } from "@/lib/analyzer";
import { GitHubApiError } from "@/lib/github";
import { parseGitHubUsername } from "@/lib/utils";

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anonymous"
  );
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  const { username: rawUsername } = await context.params;
  const parsed = parseGitHubUsername(decodeURIComponent(rawUsername));

  if (!parsed.valid) {
    return NextResponse.json(
      { error: parsed.error || "Invalid GitHub username", code: "BAD_REQUEST" },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`analyze:${ip}`);
  if (!rl.success) {
    return NextResponse.json(
      {
        error: "Rate limit reached. Please wait a moment before analyzing again.",
        code: "RATE_LIMIT",
        resetInSeconds: rl.resetInSeconds,
      },
      { status: 429 }
    );
  }

  const force = req.nextUrl.searchParams.get("force") === "1";
  const wantsStream =
    req.nextUrl.searchParams.get("stream") === "1" ||
    req.headers.get("accept")?.includes("text/event-stream");

  if (!wantsStream) {
    try {
      const report = await runProfileAnalysis(parsed.username, { force });
      return NextResponse.json(report, { status: 200 });
    } catch (err) {
      if (err instanceof GitHubApiError) {
        return NextResponse.json(
          { error: err.message, code: err.code },
          { status: err.status }
        );
      }
      return NextResponse.json(
        { error: "Failed to analyze GitHub profile.", code: "API_ERROR" },
        { status: 500 }
      );
    }
  }

  // Server-Sent Events (SSE) stream for live checklist progress
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
        );
      };

      try {
        const report = await runProfileAnalysis(parsed.username, {
          force,
          onProgress: (ev: AnalysisProgressEvent) => {
            send("progress", ev);
          },
        });
        send("complete", report);
      } catch (err) {
        if (err instanceof GitHubApiError) {
          send("error", {
            message: err.message,
            code: err.code,
            status: err.status,
          });
        } else {
          send("error", {
            message: "Failed to analyze GitHub profile.",
            code: "API_ERROR",
            status: 500,
          });
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
