/** Accounts are off unless the flag and both public Supabase vars are present. */
export function accountsEnabled(env: { flag?: string; url?: string; key?: string }): boolean {
  const flag = (env.flag ?? "").trim().toLowerCase();
  const on = flag === "1" || flag === "true";
  return on && Boolean(env.url && env.key);
}

export function readAccountEnv(): { flag?: string; url?: string; key?: string } {
  return {
    flag: import.meta.env.VITE_ACCOUNTS_ENABLED,
    url: import.meta.env.VITE_SUPABASE_URL,
    key: import.meta.env.VITE_SUPABASE_ANON_KEY,
  };
}
