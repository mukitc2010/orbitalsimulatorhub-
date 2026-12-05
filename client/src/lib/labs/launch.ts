import { circularSpeedKmS, escapeSpeedKmS, radiusFromAltitudeKm } from "../../../../shared/orbitEngine";
import { createOrbitalState, getOrbitalMetrics } from "../../orbitPhysics";

const BAND = 0.015;

export interface LaunchGrade {
  radiusKm: number;
  circularKmS: number;
  escapeKmS: number;
  matchedCircular: boolean;
  matchedEscape: boolean;
  orbitType: "elliptic" | "parabolic" | "escape";
  speedKmS: number;
  altitudeKm: number;
}

/** Live check against v = √(μ/r) and v_esc = √2 · v_c, using the shared Earth engine. */
export function gradeLaunch(altitudeKm: number, speedKmS: number): LaunchGrade {
  const radiusKm = radiusFromAltitudeKm(altitudeKm);
  const circularKmS = circularSpeedKmS(radiusKm);
  const escapeKmS = escapeSpeedKmS(radiusKm);
  const metrics = getOrbitalMetrics(createOrbitalState(altitudeKm, speedKmS));
  const near = (target: number) => Math.abs(speedKmS - target) <= Math.max(1e-6, BAND * target);
  return {
    radiusKm,
    circularKmS,
    escapeKmS,
    matchedCircular: near(circularKmS),
    matchedEscape: near(escapeKmS),
    orbitType: metrics.orbitType,
    speedKmS,
    altitudeKm: metrics.altitudeKm,
  };
}
