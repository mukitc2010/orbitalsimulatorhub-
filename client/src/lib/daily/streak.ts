/** Streak days follow the visitor's local calendar. A missed local day breaks the streak at the next local midnight. */

export type GuessMark = "correct" | "close" | "miss";

export interface DayResult {
  solved: boolean;
  attempts: number;
  marks: GuessMark[];
}

export interface StreakState {
  current: number;
  best: number;
  lastWinDate: string | null;
  days: Record<string, DayResult>;
}

export function emptyStreak(): StreakState {
  return { current: 0, best: 0, lastWinDate: null, days: {} };
}

export function localDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addLocalDays(dateKey: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) throw new Error("Date key must be YYYY-MM-DD");
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  date.setDate(date.getDate() + days);
  return localDateKey(date);
}

/** Streak still showing on `today`. It stays up through the local day after a win, then drops once a local day was missed. */
export function effectiveStreak(state: StreakState, today: string): number {
  if (!state.lastWinDate || state.current <= 0) return 0;
  if (state.lastWinDate === today || state.lastWinDate === addLocalDays(today, -1)) return state.current;
  return 0;
}

export function applyDayResult(state: StreakState, localDate: string, result: DayResult): StreakState {
  if (!/^(\d{4})-(\d{2})-(\d{2})$/.test(localDate)) throw new Error("Date key must be YYYY-MM-DD");
  const previous = state.days[localDate];
  if (previous?.solved) return state;
  const days = { ...state.days, [localDate]: result };
  if (!result.solved) return { ...state, days };
  const current = state.lastWinDate === addLocalDays(localDate, -1) ? state.current + 1 : 1;
  return {
    current,
    best: Math.max(state.best, current),
    lastWinDate: localDate,
    days,
  };
}
