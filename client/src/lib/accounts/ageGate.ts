export type AgeBand = "child" | "teen" | "adult";

/**
 * Birth year only. Someone is treated as under 13 when they might still be 12,
 * because the month and day are not collected.
 * A teen band keeps the profile private. Adults may opt in later.
 */
export function classifyBirthYear(birthYear: number, now = new Date()): AgeBand | "invalid" {
  if (!Number.isInteger(birthYear)) return "invalid";
  const year = now.getFullYear();
  if (birthYear < 1900 || birthYear > year) return "invalid";
  const youngestPossible = year - birthYear - 1;
  if (youngestPossible < 13) return "child";
  if (youngestPossible < 18) return "teen";
  return "adult";
}

export const AGE_BAND_KEY = "osh-age-band";

export function ageGateMessage(band: AgeBand): string {
  if (band === "child") {
    return "You can keep using the whole site. Accounts are not created for anyone who might be under 13. Streaks, labs, and badges stay on this device.";
  }
  if (band === "teen") {
    return "You can create an account. It stays private: no public handle, and your email is not shown.";
  }
  return "You can create an account. A public handle is optional and off until you turn it on.";
}
