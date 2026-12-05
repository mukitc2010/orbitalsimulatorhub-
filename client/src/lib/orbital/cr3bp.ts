import { EARTH_MASS_KG, EARTH_MOON_DISTANCE_KM, MOON_MASS_KG } from "./constants";

export interface LagrangePoint {
  id: "L1" | "L2" | "L3" | "L4" | "L5";
  /** Rotating-frame x, distance units (Earth–Moon separation = 1). Earth is at x = −μ. */
  x: number;
  y: number;
  /** Distance from Earth's center, km. */
  distanceFromEarthKm: number;
  /** Jacobi constant of the equilibrium (zero velocity). */
  jacobi: number;
}

export function earthMoonMassRatio(
  earthKg = EARTH_MASS_KG,
  moonKg = MOON_MASS_KG,
): number {
  return moonKg / (earthKg + moonKg);
}

/** Effective potential Ω. The Jacobi integral is C = 2Ω − v². */
export function effectivePotential(x: number, y: number, mu: number): number {
  const r1 = Math.hypot(x + mu, y);
  const r2 = Math.hypot(x - 1 + mu, y);
  return 0.5 * (x * x + y * y) + (1 - mu) / r1 + mu / r2;
}

export function jacobiConstant(x: number, y: number, vx: number, vy: number, mu: number): number {
  return 2 * effectivePotential(x, y, mu) - vx * vx - vy * vy;
}

function collinearResidual(x: number, mu: number): number {
  const r1 = Math.abs(x + mu);
  const r2 = Math.abs(x - 1 + mu);
  return x - (1 - mu) * (x + mu) / r1 ** 3 - mu * (x - 1 + mu) / r2 ** 3;
}

function solveCollinear(guess: number, mu: number): number {
  let x = guess;
  for (let i = 0; i < 50; i += 1) {
    const f = collinearResidual(x, mu);
    const h = 1e-7;
    const slope = (collinearResidual(x + h, mu) - f) / h;
    if (Math.abs(slope) < 1e-14) break;
    const step = f / slope;
    x -= step;
    if (Math.abs(step) < 1e-14) break;
  }
  return x;
}

function point(
  id: LagrangePoint["id"],
  x: number,
  y: number,
  mu: number,
  separationKm: number,
): LagrangePoint {
  const distanceFromEarthKm = Math.hypot(x + mu, y) * separationKm;
  return { id, x, y, distanceFromEarthKm, jacobi: jacobiConstant(x, y, 0, 0, mu) };
}

export function lagrangePoints(
  mu = earthMoonMassRatio(),
  separationKm = EARTH_MOON_DISTANCE_KM,
): LagrangePoint[] {
  const l1 = solveCollinear(1 - mu - Math.cbrt(mu / 3), mu);
  const l2 = solveCollinear(1 - mu + Math.cbrt(mu / 3), mu);
  const l3 = solveCollinear(-1 - (5 * mu) / 12, mu);
  const l4x = 0.5 - mu;
  const l4y = Math.sqrt(3) / 2;
  return [
    point("L1", l1, 0, mu, separationKm),
    point("L2", l2, 0, mu, separationKm),
    point("L3", l3, 0, mu, separationKm),
    point("L4", l4x, l4y, mu, separationKm),
    point("L5", l4x, -l4y, mu, separationKm),
  ];
}

export interface Cr3bpState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function cr3bpDerivative(state: Cr3bpState, mu: number): Cr3bpState {
  const { x, y, vx, vy } = state;
  const r1 = Math.hypot(x + mu, y);
  const r2 = Math.hypot(x - 1 + mu, y);
  const ax = 2 * vy + x - (1 - mu) * (x + mu) / r1 ** 3 - mu * (x - 1 + mu) / r2 ** 3;
  const ay = -2 * vx + y - (1 - mu) * y / r1 ** 3 - mu * y / r2 ** 3;
  return { x: vx, y: vy, vx: ax, vy: ay };
}

export function rk4Step(state: Cr3bpState, dt: number, mu: number): Cr3bpState {
  const k1 = cr3bpDerivative(state, mu);
  const k2 = cr3bpDerivative(offset(state, k1, dt / 2), mu);
  const k3 = cr3bpDerivative(offset(state, k2, dt / 2), mu);
  const k4 = cr3bpDerivative(offset(state, k3, dt), mu);
  return {
    x: state.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: state.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
    vx: state.vx + (dt / 6) * (k1.vx + 2 * k2.vx + 2 * k3.vx + k4.vx),
    vy: state.vy + (dt / 6) * (k1.vy + 2 * k2.vy + 2 * k3.vy + k4.vy),
  };
}

function offset(state: Cr3bpState, slope: Cr3bpState, scale: number): Cr3bpState {
  return {
    x: state.x + slope.x * scale,
    y: state.y + slope.y * scale,
    vx: state.vx + slope.vx * scale,
    vy: state.vy + slope.vy * scale,
  };
}

/**
 * Nearly circular prograde orbit around Earth in the rotating frame.
 * `radiusDu` is the distance from Earth's center in Earth–Moon distance units.
 */
export function earthCircularState(radiusDu: number, mu = earthMoonMassRatio()): Cr3bpState {
  const x = -mu + radiusDu;
  const speed = Math.sqrt((1 - mu) / radiusDu);
  return { x, y: 0, vx: 0, vy: speed - radiusDu };
}
