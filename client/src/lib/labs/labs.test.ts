import { describe, expect, it } from "vitest";
import { MU_EARTH_KM3_S2 } from "../../../../shared/const";
import { circularSpeedKmS, escapeSpeedKmS } from "../../../../shared/orbitEngine";
import { AU, SOLAR_MU, hohmannBurns, hohmannDeltaV } from "../spaceMath/engine";
import { gradeLaunch } from "./launch";
import { earthMarsPorkchop, earthMarsTransferDeltaV, hohmannEarthMars, lowestPorkchopCell } from "./porkchop";
import { completedLabIds, emptyLabProgress, loadLabProgress, recordLabResult } from "./progress";
import { gravityAssist } from "./slingshot";

describe("lab physics against μ_earth = 398600.4418 km³/s²", () => {
  it("matches circular speed, escape speed, and the tested LEO-to-GEO Hohmann", () => {
    expect(MU_EARTH_KM3_S2).toBe(398600.4418);
    expect(circularSpeedKmS(6771)).toBeCloseTo(7.6726, 3);
    expect(escapeSpeedKmS(6771)).toBeCloseTo(circularSpeedKmS(6771) * Math.SQRT2, 8);
    expect(escapeSpeedKmS(6371)).toBeCloseTo(11.186, 2);
    const burns = hohmannBurns(6771, 42164);
    expect(burns.totalKmS).toBeCloseTo(hohmannDeltaV(6771, 42164), 8);
    expect(hohmannDeltaV(6771, 42164)).toBeCloseTo(3.854, 2);
    expect(burns.dv1KmS).toBeGreaterThan(0);
    expect(burns.dv2KmS).toBeGreaterThan(0);
    expect(burns.tofSeconds / 3600).toBeGreaterThan(5);
  });

  it("passes launch checks only inside 1.5% of circular and escape speed", () => {
    const circular = gradeLaunch(400, circularSpeedKmS(6771));
    expect(circular.matchedCircular).toBe(true);
    expect(circular.matchedEscape).toBe(false);
    expect(circular.orbitType).toBe("elliptic");
    const escape = gradeLaunch(400, escapeSpeedKmS(6771));
    expect(escape.matchedEscape).toBe(true);
    expect(escape.orbitType).toBe("parabolic");
    expect(gradeLaunch(400, 3).matchedCircular).toBe(false);
  });

  it("keeps an Earth–Mars Hohmann inside the published coast window and on the porkchop minimum", () => {
    const transfer = hohmannEarthMars();
    const days = transfer.tofSeconds / 86400;
    expect(days).toBeGreaterThan(200);
    expect(days).toBeLessThan(320);
    expect(transfer.dv1KmS).toBeGreaterThan(2);
    expect(transfer.dv2KmS).toBeGreaterThan(2);
    expect(earthMarsTransferDeltaV(0, days)).toBeCloseTo(Math.abs(transfer.dv1KmS) + Math.abs(transfer.dv2KmS), 2);
    const cells = earthMarsPorkchop(5, 5);
    const best = lowestPorkchopCell(cells);
    expect(best?.dvKmS).toBeTypeOf("number");
    expect(best!.dvKmS!).toBeLessThan(20);
    expect(AU).toBeGreaterThan(1e8);
    expect(SOLAR_MU).toBeGreaterThan(1e11);
  });

  it("turns v∞ without changing its planet-frame magnitude identity", () => {
    const flyby = gravityAssist({
      muKm3S2: MU_EARTH_KM3_S2,
      planetSpeedKmS: 29.78,
      vInfKmS: 5,
      periapsisKm: 6671,
      surfaceKm: 6371,
    });
    expect(flyby.planetFrameDeltaVKmS).toBeCloseTo(2 * 5 * Math.sin(flyby.turnRad / 2), 6);
    expect(flyby.gainKmS).toBeGreaterThan(0);
    expect(flyby.outgoingSpeedKmS).toBeGreaterThan(flyby.incomingSpeedKmS);
    expect(flyby.safe).toBe(true);
    expect(gravityAssist({
      muKm3S2: MU_EARTH_KM3_S2,
      planetSpeedKmS: 29.78,
      vInfKmS: 5,
      periapsisKm: 6400,
      surfaceKm: 6371,
    }).safe).toBe(false);
  });
});

describe("lab progress", () => {
  it("records a completion locally and leaves the other labs alone", () => {
    const memory = new Map<string, string>();
    const store = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    };
    const now = new Date("2026-12-05T12:00:00Z");
    recordLabResult(store, "launch", false, now);
    let progress = recordLabResult(store, "launch", true, now);
    expect(progress.launch.attempts).toBe(2);
    expect(progress.launch.completedAt).toBe(now.toISOString());
    progress = recordLabResult(store, "launch", true, new Date("2026-12-06T12:00:00Z"));
    expect(progress.launch.completedAt).toBe(now.toISOString());
    expect(progress.launch.attempts).toBe(3);
    expect(progress.hohmann).toEqual(emptyLabProgress().hohmann);
    expect(completedLabIds(loadLabProgress(store))).toEqual(["launch"]);
  });
});
