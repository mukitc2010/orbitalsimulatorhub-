import { describe, expect, it } from "vitest";
import { accountsEnabled } from "./config";
import { buildProgressPayload } from "./sync";

describe("optional accounts", () => {
  it("stays off when the flag or Supabase env is missing", () => {
    expect(accountsEnabled({})).toBe(false);
    expect(accountsEnabled({ flag: "true", url: "https://example.supabase.co" })).toBe(false);
    expect(accountsEnabled({ flag: "false", url: "https://example.supabase.co", key: "anon" })).toBe(false);
    expect(accountsEnabled({ flag: "true", url: "https://example.supabase.co", key: "anon" })).toBe(true);
  });

  it("syncs local wins and labs, and keeps teen profiles private", () => {
    const store = {
      getItem: (key: string) => {
        if (key.includes("streak")) {
          return JSON.stringify({
            current: 2,
            best: 2,
            lastWinDate: "2026-12-05",
            days: {
              "2026-12-04": { solved: true, attempts: 1, marks: ["correct"] },
              "2026-12-05": { solved: true, attempts: 1, marks: ["correct"] },
            },
          });
        }
        return JSON.stringify({
          launch: { completedAt: "2026-12-05T00:00:00Z", attempts: 1 },
          hohmann: { completedAt: null, attempts: 0 },
          slingshot: { completedAt: null, attempts: 0 },
        });
      },
      setItem: () => undefined,
    };
    const teen = buildProgressPayload("teen", "Real Name", store);
    expect(teen.public_profile).toBe(false);
    expect(teen.handle).toBeNull();
    expect(teen.win_dates).toEqual(["2026-12-04", "2026-12-05"]);
    expect(teen.labs).toEqual(["launch"]);
    expect(teen.points).toBe(150);
    const adult = buildProgressPayload("adult", "orbit_cadet", store, ["lab-launch"], true);
    expect(adult.handle).toBe("orbit_cadet");
    expect(adult.public_profile).toBe(true);
    expect(buildProgressPayload("adult", "orbit_cadet", store).public_profile).toBe(false);
    expect(adult.points).toBe(170);
  });
});
