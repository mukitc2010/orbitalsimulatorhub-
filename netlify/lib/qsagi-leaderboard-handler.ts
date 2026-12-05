import type { ApiRequest, ApiResponse } from "../http";

export const LEADERBOARD_OFFLINE = "The leaderboard is offline right now.";

function publicName(value: unknown): string {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text || text.includes("@") || text.length > 24) return "cadet";
  return text;
}

export async function leaderboardResponse(
  method: string | undefined,
  query: Record<string, string | undefined>,
  body: unknown,
  env: NodeJS.ProcessEnv,
): Promise<{ status: number; json: Record<string, unknown> }> {
  if (method === "OPTIONS") return { status: 200, json: {} };
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return { status: 503, json: { error: LEADERBOARD_OFFLINE, leaderboard: [] } };
  }
  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  try {
    if (method === "GET") {
      const scenario = query.scenario || "SCHWARZSCHILD_FLYBY";
      const { data, error } = await supabase
        .from("qsagi_leaderboard")
        .select("id, created_at, display_name, score, scenario, run_id")
        .eq("scenario", scenario)
        .order("score", { ascending: false })
        .limit(50);
      if (error) {
        console.error("[qsagi] leaderboard read failed");
        return { status: 503, json: { error: LEADERBOARD_OFFLINE, leaderboard: [] } };
      }
      const leaderboard = (data ?? []).map((row) => ({ ...row, display_name: publicName(row.display_name) }));
      return { status: 200, json: { leaderboard } };
    }
    if (method === "POST") {
      const payload = body as { userId?: string | null; displayName?: string; scenario?: string; score?: number; runId?: string };
      if (!payload?.scenario || !Number.isFinite(payload.score) || !payload.runId) {
        return { status: 400, json: { error: "Scenario, score, and run id are required." } };
      }
      const { error } = await supabase.from("qsagi_leaderboard").insert({
        user_id: payload.userId ?? null,
        display_name: publicName(payload.displayName),
        scenario: String(payload.scenario).slice(0, 80),
        score: payload.score,
        run_id: payload.runId,
      });
      if (error) {
        console.error("[qsagi] leaderboard write failed");
        return { status: 503, json: { error: LEADERBOARD_OFFLINE } };
      }
      return { status: 200, json: { ok: true } };
    }
    return { status: 405, json: { error: "Method not allowed" } };
  } catch (err) {
    console.error("[qsagi] leaderboard error:", err);
    return { status: 503, json: { error: LEADERBOARD_OFFLINE, leaderboard: [] } };
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const result = await leaderboardResponse(req.method, req.query ?? {}, req.body, process.env);
  return res.status(result.status).json(result.json);
}
