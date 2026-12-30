import { NextResponse } from "next/server";

export async function GET() {
  const hasKey = Boolean(process.env.DEEPSEEK_API_KEY?.trim());
  const explicitDemo = String(process.env.DEMO_MODE).toLowerCase() === "true";
  const isProdVercel = process.env.VERCEL_ENV === "production";

  const mode = hasKey
    ? "live"
    : explicitDemo || !isProdVercel
      ? "demo"
      : "unconfigured";

  return NextResponse.json({
    ok: mode !== "unconfigured",
    status: mode === "unconfigured" ? "ai_not_configured" : "ok",
    mode,
    model: hasKey ? process.env.DEEPSEEK_MODEL || "deepseek-v4-flash" : null,
    timestamp: new Date().toISOString(),
  });
}
