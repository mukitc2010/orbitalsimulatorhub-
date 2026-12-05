import { describe, expect, it } from "vitest";
import { dailyChallenge, generateMissions } from "../spaceMath/engine";
import { CHALLENGE_BANK } from "./challenges";
import { gradeNumeric, gradeNumericText } from "./grade";
import { isDailyLeaderboardEnabled } from "./leaderboard";
import { selectDailyChallenge } from "./select";
import { formatShareGrid } from "./shareGrid";
import { loadStreak, rememberDay } from "./storage";
import { addLocalDays, applyDayResult, effectiveStreak, emptyStreak, localDateKey } from "./streak";

describe("daily challenge seed", () => {
  it("follows the existing UTC dailyChallenge and stays stable for a date", () => {
    const evening = new Date("2026-10-24T23:59:59Z");
    const next = new Date("2026-10-25T00:00:00Z");
    const first = selectDailyChallenge(evening);
    expect(first.seed).toBe(dailyChallenge(evening));
    expect(first.seed).toBe("daily-2026-10-24");
    expect(selectDailyChallenge(evening)).toEqual(first);
    expect(selectDailyChallenge(next).seed).toBe("daily-2026-10-25");
    expect(selectDailyChallenge(next).id).not.toBe(first.id);
  });

  it("ships at least 30 cited challenges and uses generateMissions for mission days", () => {
    expect(CHALLENGE_BANK.length).toBeGreaterThanOrEqual(30);
    const ids = new Set(CHALLENGE_BANK.map((entry) => entry.id));
    expect(ids.size).toBe(CHALLENGE_BANK.length);
    for (const entry of CHALLENGE_BANK) {
      if (entry.kind === "mission") {
        expect(entry.slot).toBeGreaterThanOrEqual(0);
        expect(entry.slot).toBeLessThanOrEqual(5);
      } else {
        expect(entry.citation.length).toBeGreaterThan(8);
        expect(entry.explanation.length).toBeGreaterThan(8);
        if (entry.kind === "puzzle") expect(entry.answer).toBeGreaterThan(0);
        if (entry.kind === "trivia") expect(entry.choices.some((choice) => choice.id === entry.correctChoiceId)).toBe(true);
      }
    }
    let sawMission = false;
    for (let day = 1; day <= 40 && !sawMission; day += 1) {
      const card = selectDailyChallenge(new Date(Date.UTC(2026, 0, day, 15)));
      if (card.kind !== "mission") continue;
      sawMission = true;
      const missions = generateMissions(card.seed);
      expect(missions.some((mission) => mission.answer === card.answer)).toBe(true);
      expect(card.prompt).toContain(missions.find((mission) => mission.answer === card.answer)?.question ?? "missing");
    }
    expect(sawMission).toBe(true);
  });
});

describe("local-midnight streaks", () => {
  it("uses the local calendar, including the minute after local midnight", () => {
    expect(localDateKey(new Date(2026, 11, 5, 0, 1))).toBe("2026-12-05");
    expect(localDateKey(new Date(2026, 11, 4, 23, 59))).toBe("2026-12-04");
    expect(addLocalDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addLocalDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("extends a streak across local midnights and breaks it after a missed local day", () => {
    const first = applyDayResult(emptyStreak(), "2026-12-04", { solved: true, attempts: 1, marks: ["correct"] });
    expect(first.current).toBe(1);
    expect(effectiveStreak(first, "2026-12-04")).toBe(1);
    expect(effectiveStreak(first, "2026-12-05")).toBe(1);
    expect(effectiveStreak(first, "2026-12-06")).toBe(0);
    const second = applyDayResult(first, "2026-12-05", { solved: true, attempts: 2, marks: ["miss", "correct"] });
    expect(second.current).toBe(2);
    expect(second.best).toBe(2);
    expect(applyDayResult(second, "2026-12-05", { solved: true, attempts: 1, marks: ["correct"] }).current).toBe(2);
    const skipped = applyDayResult(first, "2026-12-06", { solved: true, attempts: 1, marks: ["correct"] });
    expect(skipped.current).toBe(1);
    expect(skipped.best).toBe(1);
    const missed = applyDayResult(emptyStreak(), "2026-12-04", { solved: false, attempts: 6, marks: ["miss", "miss", "miss", "miss", "miss", "miss"] });
    expect(missed.current).toBe(0);
    expect(effectiveStreak(missed, "2026-12-04")).toBe(0);
  });

  it("remembers a win in a key-value store", () => {
    const memory = new Map<string, string>();
    const store = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    };
    rememberDay(store, "2026-12-05", { solved: true, attempts: 1, marks: ["correct"] });
    expect(loadStreak(store).current).toBe(1);
    expect(loadStreak(store).lastWinDate).toBe("2026-12-05");
  });
});

describe("share grid", () => {
  it("copies tiles and the streak without the answer", () => {
    const answer = "7.6726";
    const text = formatShareGrid({
      localDate: "2026-12-05",
      marks: ["miss", "close", "correct"],
      streak: 4,
      solved: true,
    });
    expect(text).toContain("🟥🟨🟩");
    expect(text).toContain("Streak 4");
    expect(text).toContain("2026-12-05");
    expect(text).toContain("https://www.orbitalsimulatorhub.com/daily");
    expect(text).not.toContain(answer);
    expect(text.toLowerCase()).not.toContain("km/s");
  });
});

describe("grading and leaderboard flag", () => {
  it("marks a 1% numeric hit correct and a 5% hit close", () => {
    expect(gradeNumeric(100, 100)).toBe("correct");
    expect(gradeNumeric(100.9, 100)).toBe("correct");
    expect(gradeNumeric(104, 100)).toBe("close");
    expect(gradeNumeric(120, 100)).toBe("miss");
    expect(gradeNumericText("1,234.5", 1234.5)).toBe("correct");
    expect(gradeNumericText("nope", 1)).toBeNull();
  });

  it("hides the leaderboard unless the flag and both Supabase env vars are set", () => {
    expect(isDailyLeaderboardEnabled({})).toBe(false);
    expect(isDailyLeaderboardEnabled({ flag: "true", url: "https://example.supabase.co" })).toBe(false);
    expect(isDailyLeaderboardEnabled({ flag: "false", url: "https://example.supabase.co", key: "anon" })).toBe(false);
    expect(isDailyLeaderboardEnabled({ flag: "true", url: "https://example.supabase.co", key: "anon" })).toBe(true);
    expect(isDailyLeaderboardEnabled({ flag: "1", url: "https://example.supabase.co", key: "anon" })).toBe(true);
  });
});
