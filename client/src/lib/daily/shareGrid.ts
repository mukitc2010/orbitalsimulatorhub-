import type { GuessMark } from "./streak";

const TILE: Record<GuessMark, string> = {
  correct: "🟩",
  close: "🟨",
  miss: "🟥",
};

/** Spoiler-free result. The text is the date, tiles, and streak — never the answer. */
export function formatShareGrid(input: {
  localDate: string;
  marks: GuessMark[];
  streak: number;
  solved: boolean;
}): string {
  const tiles = input.marks.map((mark) => TILE[mark]).join("");
  const status = input.solved ? "Cleared" : "Tried";
  return [
    "🛰️ Daily Space Challenge",
    input.localDate,
    `${status} ${tiles}`,
    `Streak ${input.streak}`,
    "https://www.orbitalsimulatorhub.com/daily",
  ].join("\n");
}
