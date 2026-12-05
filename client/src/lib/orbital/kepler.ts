import { MU_EARTH_KM3_S2 } from "./constants";

export interface KeplerElements {
  /** Semi-major axis, km. */
  aKm: number;
  /** Eccentricity, 0 ≤ e < 1. */
  e: number;
  /** Inclination, degrees. */
  iDeg: number;
  /** Right ascension of the ascending node, degrees. */
  raanDeg?: number;
  /** Argument of perigee, degrees. */
  argPerigeeDeg?: number;
  /** True anomaly, degrees. */
  trueAnomalyDeg?: number;
}

export interface EciState {
  xKm: number;
  yKm: number;
  zKm: number;
  vxKmS: number;
  vyKmS: number;
  vzKmS: number;
}

const DEG = Math.PI / 180;

export function orbitalPeriodSeconds(aKm: number, mu = MU_EARTH_KM3_S2): number {
  return 2 * Math.PI * Math.sqrt(aKm ** 3 / mu);
}

export function circularSpeedKmS(radiusKm: number, mu = MU_EARTH_KM3_S2): number {
  return Math.sqrt(mu / radiusKm);
}

/** Vis-viva speed at radius r on an ellipse of semi-major axis a. */
export function visVivaKmS(radiusKm: number, aKm: number, mu = MU_EARTH_KM3_S2): number {
  return Math.sqrt(mu * (2 / radiusKm - 1 / aKm));
}

export function radiusAtTrueAnomalyKm(aKm: number, e: number, trueAnomalyRad: number): number {
  return (aKm * (1 - e * e)) / (1 + e * Math.cos(trueAnomalyRad));
}

export function periapsisRadiusKm(aKm: number, e: number): number {
  return aKm * (1 - e);
}

export function apoapsisRadiusKm(aKm: number, e: number): number {
  return aKm * (1 + e);
}

/** Solve Kepler's equation M = E − e sin E for the eccentric anomaly. */
export function eccentricAnomalyFromMean(meanAnomalyRad: number, e: number): number {
  const M = wrapAngle(meanAnomalyRad);
  let E = e < 0.8 ? M : Math.PI;
  for (let k = 0; k < 20; k += 1) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    const step = f / fp;
    E -= step;
    if (Math.abs(step) < 1e-12) break;
  }
  return E;
}

export function trueAnomalyFromEccentric(eccentricAnomalyRad: number, e: number): number {
  const cosE = Math.cos(eccentricAnomalyRad);
  const sinE = Math.sin(eccentricAnomalyRad);
  return Math.atan2(Math.sqrt(1 - e * e) * sinE, cosE - e);
}

export function trueAnomalyFromMean(meanAnomalyRad: number, e: number): number {
  if (e < 1e-8) return wrapAngle(meanAnomalyRad);
  return trueAnomalyFromEccentric(eccentricAnomalyFromMean(meanAnomalyRad, e), e);
}

export function meanMotionRadS(aKm: number, mu = MU_EARTH_KM3_S2): number {
  return Math.sqrt(mu / aKm ** 3);
}

/** Rotate a perifocal vector into ECI. Angles are radians. */
export function perifocalToEci(
  x: number,
  y: number,
  z: number,
  iRad: number,
  raanRad: number,
  argPerigeeRad: number,
): [number, number, number] {
  const cO = Math.cos(raanRad);
  const sO = Math.sin(raanRad);
  const ci = Math.cos(iRad);
  const si = Math.sin(iRad);
  const co = Math.cos(argPerigeeRad);
  const so = Math.sin(argPerigeeRad);
  const x1 = x * co - y * so;
  const y1 = x * so + y * co;
  const z1 = z;
  const x2 = x1;
  const y2 = y1 * ci - z1 * si;
  const z2 = y1 * si + z1 * ci;
  return [x2 * cO - y2 * sO, x2 * sO + y2 * cO, z2];
}

export function keplerianState(elements: KeplerElements, mu = MU_EARTH_KM3_S2): EciState {
  const e = elements.e;
  const nu = (elements.trueAnomalyDeg ?? 0) * DEG;
  const r = radiusAtTrueAnomalyKm(elements.aKm, e, nu);
  const p = elements.aKm * (1 - e * e);
  const factor = Math.sqrt(mu / p);
  const rx = r * Math.cos(nu);
  const ry = r * Math.sin(nu);
  const vx = factor * -Math.sin(nu);
  const vy = factor * (e + Math.cos(nu));
  const iRad = elements.iDeg * DEG;
  const raan = (elements.raanDeg ?? 0) * DEG;
  const w = (elements.argPerigeeDeg ?? 0) * DEG;
  const [xKm, yKm, zKm] = perifocalToEci(rx, ry, 0, iRad, raan, w);
  const [vxKmS, vyKmS, vzKmS] = perifocalToEci(vx, vy, 0, iRad, raan, w);
  return { xKm, yKm, zKm, vxKmS, vyKmS, vzKmS };
}

export function sampleOrbitEci(
  elements: Omit<KeplerElements, "trueAnomalyDeg">,
  samples = 180,
): EciState[] {
  const pts: EciState[] = [];
  for (let i = 0; i <= samples; i += 1) {
    pts.push(keplerianState({ ...elements, trueAnomalyDeg: (360 * i) / samples }));
  }
  return pts;
}

export function wrapAngle(rad: number): number {
  const tau = Math.PI * 2;
  let a = rad % tau;
  if (a < 0) a += tau;
  return a;
}
