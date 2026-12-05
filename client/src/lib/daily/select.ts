import { dailyChallenge, generateMissions, pickFromSeed } from "../spaceMath/engine";
import { CHALLENGE_BANK, type BankEntry, type PuzzleChallenge, type TriviaChallenge } from "./challenges";

const MISSION_CITE = "Same two-body model as the Orbit Score daily missions. μ_earth = 398600.4418 km³/s² (NASA Earth GM). Formulas follow Vallado, Fundamentals of Astrodynamics and Applications.";

export interface DailyCard {
  seed: string;
  id: string;
  kind: "trivia" | "puzzle" | "mission";
  title: string;
  prompt: string;
  unit?: string;
  answer?: number;
  choices?: { id: string; label: string }[];
  correctChoiceId?: string;
  explanation: string;
  citation: string;
}

function fromBank(entry: TriviaChallenge | PuzzleChallenge, seed: string): DailyCard {
  return { seed, ...entry };
}

export function selectDailyChallenge(now = new Date(), bank: BankEntry[] = CHALLENGE_BANK): DailyCard {
  const seed = dailyChallenge(now);
  const missions = generateMissions(seed);
  const entry = bank[pickFromSeed(seed, bank.length)];
  if (entry.kind === "mission") {
    const mission = missions[entry.slot];
    if (!mission) throw new Error("Mission slot is outside today's generated set");
    return {
      seed,
      id: `${entry.id}:${mission.id}`,
      kind: "mission",
      title: mission.title,
      prompt: `${mission.brief}\n\n${mission.given.join("\n")}\n\n${mission.question}`,
      unit: mission.unit,
      answer: mission.answer,
      explanation: mission.steps.join(" "),
      citation: MISSION_CITE,
    };
  }
  return fromBank(entry, seed);
}

export function displayChoices(card: DailyCard): { id: string; label: string }[] {
  if (!card.choices?.length) return [];
  const start = pickFromSeed(card.seed, card.choices.length);
  return card.choices.map((_, index) => card.choices![(start + index) % card.choices!.length]);
}
