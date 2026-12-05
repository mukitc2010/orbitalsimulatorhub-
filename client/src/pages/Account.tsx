import { useState } from "react";
import { Link } from "wouter";
import { AgeGate } from "../components/accounts/AgeGate";
import type { AgeBand } from "../lib/accounts/ageGate";

export function Account() {
  const [band, setBand] = useState<Exclude<AgeBand, "child"> | null>(null);
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="headline">Account</h1>
      <p className="subhead mt-2">
        The site is free either way. Daily streaks and lab progress stay on this device if you skip an account.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        {!band && <AgeGate onCleared={setBand} />}
        {band && (
          <p className="text-sm text-slate-700" role="status">
            {band === "teen"
              ? "Private account. Email sign-in appears here when accounts are turned on for this deploy."
              : "Email sign-in appears here when accounts are turned on for this deploy. A public handle stays off until you choose it."}
          </p>
        )}
      </div>
      <p className="mt-4 text-sm">
        <Link href="/privacy-policy" className="underline">Privacy and children's rules</Link>
      </p>
    </div>
  );
}
