import { loadStreak, type KeyValueStore } from "../daily/storage";
import { completedLabIds, loadLabProgress } from "../labs/progress";
import { journeyPoints } from "../progress/journey";
import type { AgeBand } from "./ageGate";

export interface ProgressPayload {
  handle: string | null;
  age_band: "teen" | "adult";
  public_profile: boolean;
  win_dates: string[];
  labs: string[];
  badges: string[];
  points: number;
}

const HANDLE = /^[A-Za-z0-9_]{3,20}$/;

export function buildProgressPayload(
  band: Exclude<AgeBand, "child">,
  handle: string,
  store: KeyValueStore,
  badges: string[] = [],
  publish = false,
): ProgressPayload {
  const streak = loadStreak(store);
  const labs = completedLabIds(loadLabProgress(store));
  const winDates = Object.entries(streak.days)
    .filter(([, day]) => day.solved)
    .map(([date]) => date);
  const cleanHandle = HANDLE.test(handle) ? handle : null;
  const points = journeyPoints(labs.length, winDates.length, badges.length);
  return {
    handle: band === "adult" ? cleanHandle : null,
    age_band: band,
    public_profile: band === "adult" && publish && cleanHandle !== null,
    win_dates: winDates,
    labs,
    badges,
    points,
  };
}
