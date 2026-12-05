import { EARTH_EQUATORIAL_RADIUS_KM, EARTH_ROTATION_RAD_S, MU_EARTH_KM3_S2 } from "./constants";
import { meanMotionRadS, orbitalPeriodSeconds } from "./kepler";

export interface Subsatellite {
  latRad: number;
  lonRad: number;
}

/** Earth-central half-angle of the coverage cap. Zero when the elevation demand cannot be met. */
export function footprintHalfAngleRad(
  altitudeKm: number,
  minElevationDeg: number,
  radiusKm = EARTH_EQUATORIAL_RADIUS_KM,
): number {
  if (altitudeKm <= 0) return 0;
  const eps = (minElevationDeg * Math.PI) / 180;
  const ratio = (radiusKm / (radiusKm + altitudeKm)) * Math.cos(eps);
  if (ratio >= 1 || ratio <= -1) return 0;
  const alpha = Math.acos(ratio) - eps;
  return alpha > 0 ? alpha : 0;
}

export function footprintRadiusKm(
  altitudeKm: number,
  minElevationDeg: number,
  radiusKm = EARTH_EQUATORIAL_RADIUS_KM,
): number {
  return radiusKm * footprintHalfAngleRad(altitudeKm, minElevationDeg, radiusKm);
}

/**
 * Circular-orbit subsatellite point.
 * `argumentOfLatitudeRad` is measured from the ascending node.
 * `earthRotationRad` is the angle Earth has spun since the epoch (east positive in inertial space,
 * so geographic longitude subtracts it).
 */
export function subsatellitePoint(
  inclinationRad: number,
  argumentOfLatitudeRad: number,
  raanRad: number,
  earthRotationRad: number,
): Subsatellite {
  const latRad = Math.asin(Math.sin(inclinationRad) * Math.sin(argumentOfLatitudeRad));
  const lonInertial = Math.atan2(
    Math.sin(argumentOfLatitudeRad) * Math.cos(inclinationRad),
    Math.cos(argumentOfLatitudeRad),
  ) + raanRad;
  return { latRad, lonRad: wrapLongitude(lonInertial - earthRotationRad) };
}

export function groundTrackSamples(options: {
  altitudeKm: number;
  inclinationDeg: number;
  raanDeg?: number;
  samples?: number;
  mu?: number;
}): Subsatellite[] {
  const samples = options.samples ?? 360;
  const a = EARTH_EQUATORIAL_RADIUS_KM + options.altitudeKm;
  const n = meanMotionRadS(a, options.mu ?? MU_EARTH_KM3_S2);
  const i = (options.inclinationDeg * Math.PI) / 180;
  const raan = ((options.raanDeg ?? 0) * Math.PI) / 180;
  const points: Subsatellite[] = [];
  for (let k = 0; k <= samples; k += 1) {
    const u = (2 * Math.PI * k) / samples;
    const t = u / n;
    points.push(subsatellitePoint(i, u, raan, EARTH_ROTATION_RAD_S * t));
  }
  return points;
}

/** Geographic longitude drift of a circular equatorial satellite over one revolution, degrees. */
export function equatorialLongitudeDriftDeg(aKm: number, mu = MU_EARTH_KM3_S2): number {
  const period = orbitalPeriodSeconds(aKm, mu);
  const drift = EARTH_ROTATION_RAD_S * period;
  return (drift * 180) / Math.PI;
}

export function destinationPoint(
  latRad: number,
  lonRad: number,
  angularDistanceRad: number,
  bearingRad: number,
): Subsatellite {
  const lat2 = Math.asin(
    Math.sin(latRad) * Math.cos(angularDistanceRad) +
      Math.cos(latRad) * Math.sin(angularDistanceRad) * Math.cos(bearingRad),
  );
  const lon2 = lonRad + Math.atan2(
    Math.sin(bearingRad) * Math.sin(angularDistanceRad) * Math.cos(latRad),
    Math.cos(angularDistanceRad) - Math.sin(latRad) * Math.sin(lat2),
  );
  return { latRad: lat2, lonRad: wrapLongitude(lon2) };
}

export function footprintRing(
  latRad: number,
  lonRad: number,
  halfAngleRad: number,
  samples = 72,
): Subsatellite[] {
  const ring: Subsatellite[] = [];
  for (let k = 0; k <= samples; k += 1) {
    ring.push(destinationPoint(latRad, lonRad, halfAngleRad, (2 * Math.PI * k) / samples));
  }
  return ring;
}

export function wrapLongitude(rad: number): number {
  const tau = Math.PI * 2;
  let a = (rad + Math.PI) % tau;
  if (a < 0) a += tau;
  return a - Math.PI;
}
