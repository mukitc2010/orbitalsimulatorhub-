import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { accountsEnabled, readAccountEnv } from "./config";
import { loadStreak } from "../daily/storage";
import { loadLabProgress } from "../labs/progress";
import { awardBadges } from "../progress/journey";
import { localDateKey } from "../daily/streak";
import { buildProgressPayload } from "./sync";
import type { AgeBand } from "./ageGate";

let client: SupabaseClient | null = null;

export function accountClient(env = readAccountEnv()): SupabaseClient | null {
  if (!accountsEnabled(env)) return null;
  if (!client) {
    client = createClient(env.url as string, env.key as string, {
      auth: { persistSession: true, detectSessionInUrl: true, flowType: "pkce" },
    });
  }
  return client;
}

export async function sendMagicLink(email: string, band: Exclude<AgeBand, "child">): Promise<void> {
  const supabase = accountClient();
  if (!supabase) throw new Error("offline");
  const redirect = `${window.location.origin}/account`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirect, data: { age_band: band } },
  });
  if (error) throw new Error("offline");
}

export async function syncSignedInProgress(
  band: Exclude<AgeBand, "child">,
  handle: string,
  publish = false,
): Promise<void> {
  const supabase = accountClient();
  if (!supabase) return;
  const badges = awardBadges(loadLabProgress(localStorage), loadStreak(localStorage), localDateKey(new Date())).map((badge) => badge.id);
  const payload = buildProgressPayload(band, handle, localStorage, badges, publish);
  const { error } = await supabase.rpc("sync_learner_progress", { payload });
  if (error) throw new Error("offline");
}
