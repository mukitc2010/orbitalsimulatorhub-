import { useState, type FormEvent } from "react";
import { AGE_BAND_KEY, ageGateMessage, classifyBirthYear, type AgeBand } from "../../lib/accounts/ageGate";

export function AgeGate({ onCleared }: { onCleared: (band: Exclude<AgeBand, "child">) => void }) {
  const [year, setYear] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const band = classifyBirthYear(Number(year));
    if (band === "invalid") {
      setMessage("Enter the year you were born, using four digits.");
      return;
    }
    setMessage(ageGateMessage(band));
    if (band === "child") {
      try {
        sessionStorage.removeItem(AGE_BAND_KEY);
      } catch {
        /* Storage is optional. */
      }
      return;
    }
    try {
      sessionStorage.setItem(AGE_BAND_KEY, band);
    } catch {
      /* The next step can ask again if storage is blocked. */
    }
    onCleared(band);
  }

  return (
    <form className="space-y-3" onSubmit={submit}>
      <label className="block text-sm font-medium text-slate-800" htmlFor="birth-year">
        What year were you born?
        <span className="mt-1 block font-normal text-slate-600">We use the year only to decide whether an account is allowed. It is not saved.</span>
        <input
          id="birth-year"
          name="birth-year"
          inputMode="numeric"
          autoComplete="bday-year"
          value={year}
          onChange={(event) => setYear(event.target.value.replace(/[^\d]/g, "").slice(0, 4))}
          className="mt-2 min-h-[44px] w-full max-w-xs rounded border border-slate-300 px-3"
        />
      </label>
      <button type="submit" className="min-h-[44px] rounded bg-slate-900 px-4 text-sm font-semibold text-white">
        Continue
      </button>
      {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
    </form>
  );
}
