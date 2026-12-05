import { correctAnswer, parseNumericAnswer } from "../spaceMath/engine";
import type { GuessMark } from "./streak";

export function gradeNumeric(guess: number, expected: number): GuessMark {
  if (correctAnswer(guess, expected, "flight")) return "correct";
  if (Number.isFinite(guess) && Math.abs(guess - expected) <= Math.max(1e-8, Math.abs(expected) * 0.05)) return "close";
  return "miss";
}

export function gradeNumericText(text: string, expected: number): GuessMark | null {
  const guess = parseNumericAnswer(text);
  if (guess === null) return null;
  return gradeNumeric(guess, expected);
}
