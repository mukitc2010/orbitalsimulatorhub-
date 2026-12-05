import { useEffect, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { AgeGate } from "../components/accounts/AgeGate";
import { AGE_BAND_KEY, type AgeBand } from "../lib/accounts/ageGate";
import { accountClient, sendMagicLink, syncSignedInProgress } from "../lib/accounts/auth";
import { accountsEnabled, readAccountEnv } from "../lib/accounts/config";

const HANDLE_KEY = "osh-handle";

export function Account() {
  const enabled = accountsEnabled(readAccountEnv());
  const [band, setBand] = useState<Exclude<AgeBand, "child"> | null>(null);
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [publish, setPublish] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const supabase = accountClient();
    if (!supabase) return;
    let cancel = false;
    supabase.auth.getSession().then(({ data }) => {
      if (cancel || !data.session) return;
      setSignedIn(true);
      const storedBand = sessionStorage.getItem(AGE_BAND_KEY) === "adult" ? "adult" : "teen";
      const storedHandle = localStorage.getItem(HANDLE_KEY) ?? "";
      setBand(storedBand);
      setHandle(storedHandle);
      syncSignedInProgress(storedBand, storedHandle, false)
        .then(() => { if (!cancel) setStatus("Signed in. Streaks and labs from this device were saved to your account."); })
        .catch(() => { if (!cancel) setStatus("Signed in. Progress stayed on this device."); });
    }).catch(() => { if (!cancel) setStatus("Sign-in isn't available right now. The site still works on this device."); });
    return () => { cancel = true; };
  }, []);

  async function emailSubmit(event: FormEvent) {
    event.preventDefault();
    if (!band) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("Enter an email address to receive the sign-in link.");
      return;
    }
    try {
      await sendMagicLink(email.trim(), band);
      setStatus("Check that email for a sign-in link. It expires soon.");
    } catch {
      setStatus("Sign-in isn't available right now. Your progress stays on this device.");
    }
  }

  async function saveHandle(event: FormEvent) {
    event.preventDefault();
    if (band !== "adult") return;
    try {
      localStorage.setItem(HANDLE_KEY, handle.trim());
      await syncSignedInProgress("adult", handle.trim(), publish);
      setStatus(publish ? "Your handle can appear on the public board." : "Saved. Your profile stays private.");
    } catch {
      setStatus("The handle stayed on this device.");
    }
  }

  async function signOut() {
    const supabase = accountClient();
    await supabase?.auth.signOut();
    setSignedIn(false);
    setStatus("Signed out. Local streaks and labs are still on this device.");
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="headline">Account</h1>
      <p className="subhead mt-2">
        Optional and free. Daily streaks and lab progress work with no account and stay in this browser.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        {!enabled && (
          <p className="mb-4 text-sm text-slate-700">
            Accounts aren't turned on for this deploy. Nothing here creates a login.
          </p>
        )}
        {!band && !signedIn && <AgeGate onCleared={setBand} />}
        {band && !enabled && (
          <p role="status" className="text-sm text-slate-700">
            {band === "teen"
              ? "A teen account would stay private. Sign-in isn't turned on, so nothing was created."
              : "Sign-in isn't turned on, so nothing was created. You can keep learning on this device."}
          </p>
        )}
        {band && enabled && !signedIn && (
          <form className="space-y-3" onSubmit={emailSubmit}>
            <p className="text-sm text-slate-700">
              {band === "teen"
                ? "This account stays private. Use an email a parent or guardian is comfortable with. It is not shown publicly."
                : "We'll email you a sign-in link. No password is stored on this site."}
            </p>
            <label className="block text-sm font-medium text-slate-800" htmlFor="account-email">
              Email
              <input id="account-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 min-h-[44px] w-full rounded border border-slate-300 px-3" />
            </label>
            <button type="submit" className="min-h-[44px] rounded bg-slate-900 px-4 text-sm font-semibold text-white">Email me a link</button>
          </form>
        )}
        {signedIn && (
          <div className="space-y-3">
            {band === "adult" ? (
              <form className="space-y-3" onSubmit={saveHandle}>
                <label className="block text-sm font-medium text-slate-800" htmlFor="handle">
                  Display handle
                  <span className="mt-1 block font-normal text-slate-600">Letters, numbers, and underscores. Not your real name.</span>
                  <input id="handle" value={handle} maxLength={20} onChange={(event) => setHandle(event.target.value)} className="mt-1 min-h-[44px] w-full rounded border border-slate-300 px-3" />
                </label>
                <label className="flex min-h-[44px] items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={publish} onChange={(event) => setPublish(event.target.checked)} />
                  Show this handle on the public leaderboard
                </label>
                <button type="submit" className="min-h-[44px] rounded bg-slate-900 px-4 text-sm font-semibold text-white">Save</button>
              </form>
            ) : (
              <p className="text-sm text-slate-700">Your profile stays private. It is not listed on the public board.</p>
            )}
            <button type="button" className="min-h-[44px] rounded border border-slate-300 px-4 text-sm" onClick={signOut}>Sign out</button>
          </div>
        )}
        {status && <p role="status" className="mt-3 text-sm text-slate-700">{status}</p>}
      </div>
      <p className="mt-4 text-sm">
        <Link href="/privacy-policy" className="underline">Privacy and children's rules</Link>
      </p>
    </div>
  );
}
