import { MU_EARTH_KM3_S2 } from "../../../../shared/const";

export interface FlybyBody {
  id: string;
  name: string;
  muKm3S2: number;
  radiusKm: number;
  heliocentricKmS: number;
  citation: string;
}

/** Earth μ matches the shared constant. Other bodies use NASA planetary fact-sheet GM and equatorial radius. */
export const FLYBY_BODIES: FlybyBody[] = [
  {
    id: "earth",
    name: "Earth",
    muKm3S2: MU_EARTH_KM3_S2,
    radiusKm: 6371,
    heliocentricKmS: 29.78,
    citation: "NASA Earth fact sheet GM and a circular heliocentric speed near 29.8 km/s.",
  },
  {
    id: "venus",
    name: "Venus",
    muKm3S2: 324859,
    radiusKm: 6052,
    heliocentricKmS: 35.02,
    citation: "NASA Venus fact sheet: GM 3.24859×10^5 km³/s², radius 6051.8 km.",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    muKm3S2: 126686534,
    radiusKm: 71492,
    heliocentricKmS: 13.06,
    citation: "NASA Jupiter fact sheet: GM 1.26686534×10^8 km³/s², equatorial radius 71492 km.",
  },
];

export interface SlingshotResult {
  eccentricity: number;
  turnRad: number;
  turnDeg: number;
  incomingSpeedKmS: number;
  outgoingSpeedKmS: number;
  gainKmS: number;
  planetFrameDeltaVKmS: number;
  safe: boolean;
}

/**
 * Planar trailing flyby. The turn δ = 2 arcsin(1/e), e = 1 + rp v∞² / μ,
 * rotates v∞ until it lies along the planet's velocity when the aimpoint allows it.
 * |Δv| in the planet frame is 2 v∞ sin(δ/2).
 */
export function gravityAssist(input: {
  muKm3S2: number;
  planetSpeedKmS: number;
  vInfKmS: number;
  periapsisKm: number;
  surfaceKm: number;
}): SlingshotResult {
  const { muKm3S2, planetSpeedKmS, vInfKmS, periapsisKm, surfaceKm } = input;
  if (!(muKm3S2 > 0) || !(vInfKmS > 0) || !(periapsisKm > 0)) {
    throw new Error("μ, v∞, and periapsis must be positive.");
  }
  const eccentricity = 1 + (periapsisKm * vInfKmS ** 2) / muKm3S2;
  const turnRad = 2 * Math.asin(1 / eccentricity);
  const vInfOut = { x: vInfKmS, y: 0 };
  const vInfIn = {
    x: vInfKmS * Math.cos(turnRad),
    y: vInfKmS * Math.sin(turnRad),
  };
  const incoming = { x: planetSpeedKmS + vInfIn.x, y: vInfIn.y };
  const outgoing = { x: planetSpeedKmS + vInfOut.x, y: 0 };
  const incomingSpeedKmS = Math.hypot(incoming.x, incoming.y);
  const outgoingSpeedKmS = Math.hypot(outgoing.x, outgoing.y);
  const delta = {
    x: outgoing.x - incoming.x,
    y: outgoing.y - incoming.y,
  };
  return {
    eccentricity,
    turnRad,
    turnDeg: (turnRad * 180) / Math.PI,
    incomingSpeedKmS,
    outgoingSpeedKmS,
    gainKmS: outgoingSpeedKmS - incomingSpeedKmS,
    planetFrameDeltaVKmS: Math.hypot(delta.x, delta.y),
    safe: periapsisKm >= surfaceKm + 200,
  };
}
