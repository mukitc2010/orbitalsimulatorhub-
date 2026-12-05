/** Gravitational parameter of Earth (EGM-96), km³/s². */
export const MU_EARTH_KM3_S2 = 398600.4418;

/** WGS-84 equatorial radius. GEO altitude 35,786 km is measured from this value. */
export const EARTH_EQUATORIAL_RADIUS_KM = 6378.137;

/** Mean radius used by older lessons on this site. */
export const EARTH_MEAN_RADIUS_KM = 6371;

/** Lowest semi-major altitude the embed and visualizers accept. */
export const MIN_ORBIT_ALTITUDE_KM = 160;

/** Upper clamp so a bad query string cannot explode the drawing scale. */
export const MAX_SEMI_MAJOR_AXIS_KM = 500_000;

/** Eccentricity is clamped to this so the orbit stays an ellipse (e < 1). */
export const MAX_ECCENTRICITY = 0.999;

/** Geocentric radius of a geostationary orbit, km. */
export const GEO_RADIUS_KM = 42164.17;

/** Sidereal day, seconds. */
export const EARTH_SIDEREAL_DAY_S = 86164.0905;

/** Earth rotation rate, rad/s (IAU). */
export const EARTH_ROTATION_RAD_S = 7.292115e-5;

export const EARTH_MASS_KG = 5.9722e24;
export const MOON_MASS_KG = 7.342e22;
export const EARTH_MOON_DISTANCE_KM = 384_400;

export function minSemiMajorAxisKm(
  radiusKm = EARTH_EQUATORIAL_RADIUS_KM,
  minAltitudeKm = MIN_ORBIT_ALTITUDE_KM,
): number {
  return radiusKm + minAltitudeKm;
}
