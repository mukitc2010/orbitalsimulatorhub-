import { describe, expect, it } from "vitest";
import {
  EARTH_EQUATORIAL_RADIUS_KM,
  EARTH_MOON_DISTANCE_KM,
  GEO_RADIUS_KM,
  MU_EARTH_KM3_S2,
} from "./constants";
import { cr3bpDerivative, earthCircularState, earthMoonMassRatio, jacobiConstant, lagrangePoints, rk4Step } from "./cr3bp";
import { parseOrbitQuery, parseSearchParams, presetElements } from "./elements";
import { equatorialLongitudeDriftDeg, footprintHalfAngleRad, footprintRadiusKm, subsatellitePoint } from "./groundTrack";
import {
  eccentricAnomalyFromMean,
  keplerianState,
  orbitalPeriodSeconds,
  periapsisRadiusKm,
  trueAnomalyFromMean,
  visVivaKmS,
} from "./kepler";
import { biellipticTransfer, hohmannTransfer } from "./transfers";

describe("keplerian readouts", () => {
  it("gives the ISS a period near 92.7 minutes at 408 km", () => {
    const a = EARTH_EQUATORIAL_RADIUS_KM + 408;
    const minutes = orbitalPeriodSeconds(a) / 60;
    expect(minutes).toBeGreaterThan(92.65);
    expect(minutes).toBeLessThan(92.85);
  });

  it("matches vis-viva to the rotated state speed", () => {
    const a = 26600;
    const e = 0.74;
    const state = keplerianState({ aKm: a, e, iDeg: 63.4, trueAnomalyDeg: 40 });
    const r = Math.hypot(state.xKm, state.yKm, state.zKm);
    const v = Math.hypot(state.vxKmS, state.vyKmS, state.vzKmS);
    expect(v).toBeCloseTo(visVivaKmS(r, a), 6);
    expect(periapsisRadiusKm(a, e) - EARTH_EQUATORIAL_RADIUS_KM).toBeCloseTo(537.86, 1);
  });

  it("solves Kepler's equation", () => {
    const e = 0.74;
    const M = 1.2;
    const E = eccentricAnomalyFromMean(M, e);
    expect(E - e * Math.sin(E)).toBeCloseTo(M, 10);
    const nu = trueAnomalyFromMean(0, e);
    expect(nu).toBeCloseTo(0, 8);
  });
});

describe("transfers", () => {
  it("puts a 300 km LEO to GEO Hohmann near 3.9 km/s", () => {
    const result = hohmannTransfer(EARTH_EQUATORIAL_RADIUS_KM + 300, GEO_RADIUS_KM);
    expect(result.totalDvKmS).toBeGreaterThan(3.85);
    expect(result.totalDvKmS).toBeLessThan(4.05);
    expect(result.dv1KmS).toBeGreaterThan(result.dv2KmS);
    expect(result.tofSeconds / 3600).toBeGreaterThan(5);
    expect(result.tofSeconds / 3600).toBeLessThan(6);
  });

  it("uses more delta-v for bi-elliptic than Hohmann on LEO to GEO", () => {
    const r1 = EARTH_EQUATORIAL_RADIUS_KM + 300;
    const h = hohmannTransfer(r1, GEO_RADIUS_KM);
    const b = biellipticTransfer(r1, GEO_RADIUS_KM, 100_000);
    expect(b.totalDvKmS).toBeGreaterThan(h.totalDvKmS);
    expect(b.tofSeconds).toBeGreaterThan(h.tofSeconds);
  });
});

describe("ground track", () => {
  it("gives LEO a finite footprint and GEO almost no longitude drift", () => {
    const alpha = footprintHalfAngleRad(400, 0);
    expect(alpha).toBeGreaterThan(0.3);
    expect(alpha).toBeLessThan(0.4);
    expect(footprintRadiusKm(400, 10)).toBeLessThan(footprintRadiusKm(400, 0));
    expect(footprintHalfAngleRad(200, 80)).toBeGreaterThan(0);
    expect(footprintHalfAngleRad(200, 80)).toBeLessThan(footprintHalfAngleRad(200, 0));
    const drift = equatorialLongitudeDriftDeg(GEO_RADIUS_KM);
    expect(Math.abs(drift - 360)).toBeLessThan(0.2);
  });

  it("puts an inclined satellite on a sine-shaped latitude", () => {
    const i = (51.6 * Math.PI) / 180;
    const node = subsatellitePoint(i, 0, 0, 0);
    const peak = subsatellitePoint(i, Math.PI / 2, 0, 0);
    expect(node.latRad).toBeCloseTo(0, 8);
    expect(peak.latRad).toBeCloseTo(i, 6);
  });
});

describe("Earth-Moon Lagrange points", () => {
  it("places L1 about 326,000 km from Earth", () => {
    const points = lagrangePoints();
    const l1 = points.find((p) => p.id === "L1")!;
    expect(l1.distanceFromEarthKm).toBeGreaterThan(320_000);
    expect(l1.distanceFromEarthKm).toBeLessThan(332_000);
    const l4 = points.find((p) => p.id === "L4")!;
    expect(l4.distanceFromEarthKm).toBeCloseTo(EARTH_MOON_DISTANCE_KM, 0);
    expect(l4.y).toBeGreaterThan(0);
    expect(points.find((p) => p.id === "L5")!.y).toBeLessThan(0);
  });

  it("conserves the Jacobi constant on a short integration", () => {
    const mu = earthMoonMassRatio();
    let state = earthCircularState(0.08, mu);
    const c0 = jacobiConstant(state.x, state.y, state.vx, state.vy, mu);
    for (let i = 0; i < 400; i += 1) state = rk4Step(state, 0.0002, mu);
    const c1 = jacobiConstant(state.x, state.y, state.vx, state.vy, mu);
    expect(Math.abs(c1 - c0)).toBeLessThan(1e-6);
    expect(cr3bpDerivative(state, mu).x).toBeCloseTo(state.vx, 8);
  });
});

describe("embed orbital elements", () => {
  it("parses GPS-like and Molniya query strings", () => {
    const gps = parseSearchParams(new URLSearchParams("a=26560&e=0.01&i=55"));
    expect(gps.elements).toEqual({ aKm: 26560, e: 0.01, iDeg: 55 });
    expect(gps.preset).toBeNull();
    const molniya = parseSearchParams(new URLSearchParams("a=26600&e=0.74&i=63.4"));
    expect(molniya.elements.e).toBeCloseTo(0.74);
    expect(molniya.elements.iDeg).toBeCloseTo(63.4);
  });

  it("clamps out-of-range numbers and ignores bad tokens", () => {
    const clamped = parseOrbitQuery({ a: "10", e: "2", i: "-20" });
    expect(clamped.elements.aKm).toBeCloseTo(EARTH_EQUATORIAL_RADIUS_KM + 160);
    expect(clamped.elements.e).toBeCloseTo(0.999);
    expect(clamped.elements.iDeg).toBe(0);
    expect(clamped.adjustments).toEqual(expect.arrayContaining(["a", "e", "i"]));

    const fallback = parseOrbitQuery({ orbit: "MEO", e: "nope", i: "55" });
    expect(fallback.elements.aKm).toBeCloseTo(presetElements("MEO").aKm);
    expect(fallback.elements.e).toBe(0);
    expect(fallback.elements.iDeg).toBe(55);
    expect(fallback.adjustments).toContain("e");
  });

  it("lets an explicit semi-major axis override a preset", () => {
    const parsed = parseOrbitQuery({ orbit: "LEO", a: "26560", e: "0.01", i: "55" });
    expect(parsed.elements.aKm).toBe(26560);
    expect(parsed.preset).toBeNull();
  });

  it("uses circular LEO when nothing is provided", () => {
    const parsed = parseOrbitQuery({});
    expect(parsed.preset).toBe("LEO");
    expect(parsed.elements.e).toBe(0);
    expect(parsed.elements.iDeg).toBeCloseTo(51.6);
    expect(orbitalPeriodSeconds(parsed.elements.aKm) / 60).toBeGreaterThan(90);
    expect(orbitalPeriodSeconds(parsed.elements.aKm) / 60).toBeLessThan(94);
    expect(visVivaKmS(parsed.elements.aKm, parsed.elements.aKm)).toBeCloseTo(Math.sqrt(MU_EARTH_KM3_S2 / parsed.elements.aKm), 8);
  });
});
