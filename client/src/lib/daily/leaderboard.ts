/**
 * Optional public board. Off unless VITE_DAILY_LEADERBOARD is true AND the
 * Supabase URL and anon key are set. Handles only — no real names.
 * The browser never receives a service-role key.
 */
export function isDailyLeaderboardEnabled(env: { flag?: string; url?: string; key?: string }): boolean {
  const flag = (env.flag ?? "").trim().toLowerCase();
  const on = flag === "1" || flag === "true";
  return on && Boolean(env.url && env.key);
}

export function readLeaderboardEnv(): { flag?: string; url?: string; key?: string } {
  return {
    flag: import.meta.env.VITE_DAILY_LEADERBOARD,
    url: import.meta.env.VITE_SUPABASE_URL,
    key: import.meta.env.VITE_SUPABASE_ANON_KEY,
  };
}

export interface BoardRow {
  handle: string;
  current_streak: number;
  best_streak: number;
  solves: number;
}

export async function fetchDailyLeaderboard(env = readLeaderboardEnv()): Promise<BoardRow[]> {
  if (!isDailyLeaderboardEnabled(env)) return [];
  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(env.url as string, env.key as string);
  const { data, error } = await supabase
    .from("daily_leaderboard")
    .select("handle, current_streak, best_streak, solves")
    .limit(20);
  if (error) throw new Error("Leaderboard is unavailable.");
  return (data ?? []).filter((row): row is BoardRow =>
    typeof row.handle === "string" && /^[A-Za-z0-9_]{3,20}$/.test(row.handle));
}
