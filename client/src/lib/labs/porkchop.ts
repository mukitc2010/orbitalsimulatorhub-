import { AU, SOLAR_MU, hohmannBurns } from "../spaceMath/engine";

/** Mars semi-major axis rounded the same way the Orbit Score missions do. NASA fact sheet value is 1.5237 AU. */
export const MARS_AU = 1.524;

type Vec = [number, number, number];

function dot(a: Vec, b: Vec): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function mag(a: Vec): number {
  return Math.hypot(a[0], a[1], a[2]);
}

function sub(a: Vec, b: Vec): Vec {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

export function stumpffC2(z: number): number {
  if (z > 1e-6) return (1 - Math.cos(Math.sqrt(z))) / z;
  if (z < -1e-6) return (Math.cosh(Math.sqrt(-z)) - 1) / -z;
  return 0.5 - z / 24 + (z * z) / 720;
}

export function stumpffC3(z: number): number {
  if (z > 1e-6) {
    const root = Math.sqrt(z);
    return (root - Math.sin(root)) / (root * z);
  }
  if (z < -1e-6) {
    const root = Math.sqrt(-z);
    return (Math.sinh(root) - root) / (root * -z);
  }
  return 1 / 6 - z / 120 + (z * z) / 5040;
}

export interface LambertBurn {
  dvKmS: number;
  v1: Vec;
  v2: Vec;
}

/**
 * Short universal-variable Lambert solve (Curtis algorithm 5.2).
 * Returns null when the geometry is singular or the time of flight has no root in the scanned bracket.
 * Exactly 180° transfers are left to the Hohmann formula by the caller.
 */
export function lambertDeltaV(r1: Vec, r2: Vec, tofSeconds: number, mu: number): LambertBurn | null {
  if (!(tofSeconds > 0) || !(mu > 0)) return null;
  const mag1 = mag(r1);
  const mag2 = mag(r2);
  const cosTheta = Math.min(1, Math.max(-1, dot(r1, r2) / (mag1 * mag2)));
  const crossZ = r1[0] * r2[1] - r1[1] * r2[0];
  let theta = Math.acos(cosTheta);
  if (crossZ < 0) theta = 2 * Math.PI - theta;
  if (Math.abs(theta) < 1e-4 || Math.abs(theta - 2 * Math.PI) < 1e-4) return null;
  if (Math.abs(theta - Math.PI) < 1e-3) return null;
  const chord = 1 - Math.cos(theta);
  if (chord < 1e-8) return null;
  const A = Math.sin(theta) * Math.sqrt((mag1 * mag2) / chord);

  const yOf = (z: number) => {
    const c2 = stumpffC2(z);
    if (!(c2 > 0)) return NaN;
    return mag1 + mag2 + (A * (z * stumpffC3(z) - 1)) / Math.sqrt(c2);
  };
  const residual = (z: number) => {
    const c2 = stumpffC2(z);
    const yy = yOf(z);
    if (!(c2 > 0) || !(yy > 0)) return NaN;
    return (yy / c2) ** 1.5 * stumpffC3(z) + A * Math.sqrt(yy) - Math.sqrt(mu) * tofSeconds;
  };

  const hi = (2 * Math.PI) ** 2 - 0.01;
  let previousZ = -8;
  let previous = residual(previousZ);
  let root: number | null = null;
  for (let step = 1; step <= 64; step += 1) {
    const z = -8 + ((hi + 8) * step) / 64;
    const value = residual(z);
    if (Number.isFinite(previous) && Number.isFinite(value) && previous * value <= 0) {
      let left = previousZ;
      let right = z;
      let leftValue = previous;
      for (let i = 0; i < 48; i += 1) {
        const mid = (left + right) / 2;
        const midValue = residual(mid);
        if (!Number.isFinite(midValue)) break;
        if (Math.abs(midValue) < 1e-4 * Math.sqrt(mu) * tofSeconds) {
          root = mid;
          break;
        }
        if (leftValue * midValue <= 0) right = mid;
        else {
          left = mid;
          leftValue = midValue;
        }
      }
      root = root ?? (left + right) / 2;
      break;
    }
    previousZ = z;
    previous = value;
  }
  if (root === null) return null;
  const yy = yOf(root);
  const g = A * Math.sqrt(yy / mu);
  if (!Number.isFinite(g) || Math.abs(g) < 1e-8) return null;
  const f = 1 - yy / mag1;
  const gDot = 1 - yy / mag2;
  const v1: Vec = [
    (r2[0] - f * r1[0]) / g,
    (r2[1] - f * r1[1]) / g,
    (r2[2] - f * r1[2]) / g,
  ];
  const v2: Vec = [
    (gDot * r2[0] - r1[0]) / g,
    (gDot * r2[1] - r1[1]) / g,
    (gDot * r2[2] - r1[2]) / g,
  ];
  return { dvKmS: 0, v1, v2 };
}

export interface BodyState {
  r: Vec;
  v: Vec;
}

export function circularState(radiusKm: number, angleRad: number, mu: number): BodyState {
  const speed = Math.sqrt(mu / radiusKm);
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return {
    r: [radiusKm * cos, radiusKm * sin, 0],
    v: [-speed * sin, speed * cos, 0],
  };
}

export function hohmannEarthMars() {
  return hohmannBurns(AU, MARS_AU * AU, SOLAR_MU);
}

/**
 * Earth–Mars porkchop cell. Departure day 0 is the ideal Hohmann alignment
 * (Mars leads by π − n_mars · t_hohmann). Δv is the sum of the two heliocentric burns.
 */
export function earthMarsTransferDeltaV(departDay: number, tofDays: number): number | null {
  const mu = SOLAR_MU;
  const rEarth = AU;
  const rMars = MARS_AU * AU;
  const burns = hohmannEarthMars();
  const nEarth = Math.sqrt(mu / rEarth ** 3);
  const nMars = Math.sqrt(mu / rMars ** 3);
  const lead = Math.PI - nMars * burns.tofSeconds;
  const t = departDay * 86400;
  const tof = tofDays * 86400;
  const earth = circularState(rEarth, nEarth * t, mu);
  const mars = circularState(rMars, lead + nMars * (t + tof), mu);
  const cosTheta = Math.min(1, Math.max(-1, dot(earth.r, mars.r) / (mag(earth.r) * mag(mars.r))));
  const theta = Math.acos(cosTheta);
  if (Math.abs(theta - Math.PI) < 0.02 && Math.abs(tof - burns.tofSeconds) / burns.tofSeconds < 0.02 && Math.abs(departDay) < 1) {
    return Math.abs(burns.dv1KmS) + Math.abs(burns.dv2KmS);
  }
  const solved = lambertDeltaV(earth.r, mars.r, tof, mu);
  if (!solved) return null;
  return mag(sub(solved.v1, earth.v)) + mag(sub(solved.v2, mars.v));
}

export interface PorkchopCell {
  departDay: number;
  tofDays: number;
  dvKmS: number | null;
}

export function earthMarsPorkchop(departureSteps = 13, tofSteps = 9): PorkchopCell[] {
  const cells: PorkchopCell[] = [];
  for (let i = 0; i < departureSteps; i += 1) {
    const departDay = (i / Math.max(1, departureSteps - 1)) * 780;
    for (let j = 0; j < tofSteps; j += 1) {
      const tofDays = 120 + (j / Math.max(1, tofSteps - 1)) * 280;
      cells.push({ departDay, tofDays, dvKmS: earthMarsTransferDeltaV(departDay, tofDays) });
    }
  }
  return cells;
}

export function lowestPorkchopCell(cells: PorkchopCell[]): PorkchopCell | null {
  let best: PorkchopCell | null = null;
  for (const cell of cells) {
    if (cell.dvKmS === null) continue;
    if (!best || best.dvKmS === null || cell.dvKmS < best.dvKmS) best = cell;
  }
  return best;
}
