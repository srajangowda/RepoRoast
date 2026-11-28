import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { runProfileAnalysis } from "@/lib/analyzer";
import { parseGitHubUsername } from "@/lib/utils";

export const runtime = "nodejs";

async function fetchAvatarDataUri(url: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "image/png";
    const buf = await res.arrayBuffer();
    const base64 = Buffer.from(buf).toString("base64");
    return `data:${contentType};base64,${base64}`;
  } catch {
    return null;
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  const { username: raw } = await context.params;
  const parsed = parseGitHubUsername(decodeURIComponent(raw));
  const theme = req.nextUrl.searchParams.get("theme") || "midnight";

  if (!parsed.valid) {
    return new Response("Invalid username", { status: 400 });
  }

  let report;
  try {
    report = await runProfileAnalysis(parsed.username);
  } catch {
    return new Response("Profile not found", { status: 404 });
  }

  const avatarDataUri = await fetchAvatarDataUri(report.profile.avatarUrl);
  const initials = (report.profile.name || report.username)
    .slice(0, 2)
    .toUpperCase();

  const isIvory = theme === "ivory";
  const isLime = theme === "lime";

  const bg = isLime ? "#CDF22B" : isIvory ? "#FAF8F3" : "#08090B";
  const fg = isLime || isIvory ? "#08090B" : "#FAF8F3";
  const muted = isLime ? "#3E4C00" : isIvory ? "#45474A" : "#84847F";
  const cardTileBg = isLime ? "#08090B" : "#CDF22B";
  const cardTileFg = isLime ? "#CDF22B" : "#08090B";
  const border = isLime
    ? "rgba(8,9,11,0.18)"
    : isIvory
    ? "#E4E0D6"
    : "#24262B";

  const top3 = report.categories.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: bg,
          color: fg,
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: `2px solid ${border}`,
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {avatarDataUri ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarDataUri}
                alt={report.username}
                width={72}
                height={72}
                style={{
                  borderRadius: "16px",
                  border: `3px solid ${isLime ? "#08090B" : "#CDF22B"}`,
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "16px",
                  backgroundColor: cardTileBg,
                  color: cardTileFg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  fontWeight: 900,
                }}
              >
                {initials}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "30px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                {(report.profile.name || report.username).toUpperCase()}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "20px",
                  color: isLime ? "#08090B" : "#CDF22B",
                  fontWeight: 600,
                }}
              >
                {`@${report.username} • github.com/${report.username}`}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              REPOROAST.
            </div>
            <div style={{ display: "flex", fontSize: "14px", color: muted }}>
              {`AUDIT ID: #${report.id}`}
            </div>
          </div>
        </div>

        {/* Center Score + Verdict */}
        <div style={{ display: "flex", alignItems: "center", gap: "40px" }}>
          <div
            style={{
              width: "190px",
              height: "190px",
              borderRadius: "24px",
              backgroundColor: cardTileBg,
              color: cardTileFg,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "86px",
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              {String(report.totalScore)}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "16px",
                fontWeight: 800,
                letterSpacing: "0.1em",
                marginTop: "6px",
              }}
            >
              {`TIER RANK ${report.tierGrade}`}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: isLime ? "#08090B" : "#CDF22B",
                marginBottom: "8px",
              }}
            >
              {`DIAGNOSTIC VERDICT • TOP ${report.percentile}%`}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "48px",
                fontWeight: 900,
                lineHeight: 1.05,
                marginBottom: "14px",
              }}
            >
              {`“${report.verdictLabel.toUpperCase()}.”`}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "21px",
                color: muted,
                lineHeight: 1.35,
              }}
            >
              {report.ai.roastLine.slice(0, 150)}
            </div>
          </div>
        </div>

        {/* Bottom 3 Metrics + Stack */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            borderTop: `1px solid ${border}`,
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            {top3.map((cat) => (
              <div
                key={cat.key}
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                <div
                  style={{
                    display: "flex",
                    fontSize: "13px",
                    color: muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {cat.label}
                </div>
                <div style={{ display: "flex", fontSize: "22px", fontWeight: 800 }}>
                  {`${cat.score}/100`}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {report.languages.slice(0, 3).map((lang) => (
              <div
                key={lang.name}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  border: `1px solid ${border}`,
                  fontSize: "15px",
                  fontWeight: 600,
                }}
              >
                {`${lang.name} ${lang.percentage}%`}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
