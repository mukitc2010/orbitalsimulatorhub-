import { describe, expect, it } from "vitest";
import { emptyStreak } from "../daily/streak";
import { emptyLabProgress } from "../labs/progress";
import { awardBadges, buildCertificatePdf, certificateLines, journeyPoints, marsStageIndex } from "./journey";

describe("mission-to-mars progress", () => {
  it("advances stages only as labs are cleared and awards matching badges", () => {
    const progress = emptyLabProgress();
    const streak = emptyStreak();
    expect(marsStageIndex([])).toBe(0);
    progress.launch.completedAt = "2026-12-05T00:00:00Z";
    expect(marsStageIndex(["launch"])).toBe(1);
    progress.hohmann.completedAt = "2026-12-05T00:00:00Z";
    progress.slingshot.completedAt = "2026-12-05T00:00:00Z";
    streak.best = 3;
    streak.current = 3;
    streak.lastWinDate = "2026-12-05";
    streak.days["2026-12-05"] = { solved: true, attempts: 1, marks: ["correct"] };
    const badges = awardBadges(progress, streak, "2026-12-05");
    expect(marsStageIndex(["launch", "hohmann", "slingshot"])).toBe(3);
    expect(badges.map((badge) => badge.id)).toEqual(["first-lab", "launch", "hohmann", "slingshot", "all-labs", "daily-first", "streak-3"]);
    expect(journeyPoints(3, 1, badges.length)).toBe(3 * 100 + 25 + badges.length * 20);
  });

  it("builds a free PDF certificate without the answer key or a price", () => {
    const lines = certificateLines("orbit_cadet", "Mars arrival", "2026-12-05");
    const bytes = buildCertificatePdf(lines);
    const text = new TextDecoder().decode(bytes);
    expect(text.startsWith("%PDF-1.4")).toBe(true);
    expect(text).toContain("orbit_cadet");
    expect(text).toContain("Mars arrival");
    expect(text).toContain("No fee");
    expect(text.toLowerCase()).not.toContain("price");
    expect(text).toContain("%%EOF");
  });
});
