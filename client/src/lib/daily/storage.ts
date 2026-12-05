import { applyDayResult, emptyStreak, type DayResult, type GuessMark, type StreakState } from "./streak";

export const DAILY_STREAK_KEY = "osh-daily-streak-v1";

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function isMark(value: unknown): value is GuessMark {
  return value === "correct" || value === "close" || value === "miss";
}

function isDay(value: unknown): value is DayResult {
  if (!value || typeof value !== "object") return false;
  const day = value as DayResult;
  return typeof day.solved === "boolean"
    && Number.isInteger(day.attempts)
    && day.attempts >= 0
    && day.attempts <= 6
    && Array.isArray(day.marks)
    && day.marks.length <= 6
    && day.marks.every(isMark);
}

export function loadStreak(store: KeyValueStore): StreakState {
  try {
    const raw = store.getItem(DAILY_STREAK_KEY);
    if (!raw) return emptyStreak();
    const parsed = JSON.parse(raw) as Partial<StreakState>;
    if (!parsed || typeof parsed !== "object" || !parsed.days || typeof parsed.days !== "object") return emptyStreak();
    const days: StreakState["days"] = {};
    for (const [key, value] of Object.entries(parsed.days)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(key) && isDay(value)) days[key] = value;
    }
    const lastWinDate = typeof parsed.lastWinDate === "string" && days[parsed.lastWinDate]?.solved
      ? parsed.lastWinDate
      : null;
    const current = Number.isInteger(parsed.current) && (parsed.current as number) >= 0 ? parsed.current as number : 0;
    const best = Number.isInteger(parsed.best) && (parsed.best as number) >= 0 ? parsed.best as number : current;
    return { current: lastWinDate ? current : 0, best, lastWinDate, days };
  } catch {
    return emptyStreak();
  }
}

export function saveStreak(store: KeyValueStore, state: StreakState): void {
  try {
    store.setItem(DAILY_STREAK_KEY, JSON.stringify(state));
  } catch {
    /* Private mode and full disks keep the streak for this visit only. */
  }
}

export function rememberDay(store: KeyValueStore, localDate: string, result: DayResult): StreakState {
  const next = applyDayResult(loadStreak(store), localDate, result);
  saveStreak(store, next);
  return next;
}
