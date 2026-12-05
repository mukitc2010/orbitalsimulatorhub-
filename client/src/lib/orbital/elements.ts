import {
  EARTH_EQUATORIAL_RADIUS_KM,
  MAX_ECCENTRICITY,
  MAX_SEMI_MAJOR_AXIS_KM,
  MIN_ORBIT_ALTITUDE_KM,
  minSemiMajorAxisKm,
} from "./constants";

export type OrbitPresetId = "LEO" | "MEO" | "GEO";

export interface OrbitElements {
  aKm: number;
  e: number;
  iDeg: number;
}

export interface OrbitPreset {
  id: OrbitPresetId;
  label: string;
  altitudeKm: number;
  e: number;
  iDeg: number;
}

/** Presets are circular. Inclination is the textbook value for that regime. */
export const ORBIT_PRESETS: Record<OrbitPresetId, OrbitPreset> = {
  LEO: { id: "LEO", label: "LEO", altitudeKm: 400, e: 0, iDeg: 51.6 },
  MEO: { id: "MEO", label: "MEO", altitudeKm: 20200, e: 0, iDeg: 55 },
  GEO: { id: "GEO", label: "GEO", altitudeKm: 35786, e: 0, iDeg: 0 },
};

export const DEFAULT_PRESET: OrbitPresetId = "LEO";

export interface ParsedOrbit {
  elements: OrbitElements;
  /** Set when a named preset was applied and a/e/i did not override it. */
  preset: OrbitPresetId | null;
  /** Fields that were clamped or ignored. */
  adjustments: string[];
}

export function semiMajorFromAltitude(altitudeKm: number, radiusKm = EARTH_EQUATORIAL_RADIUS_KM): number {
  return radiusKm + altitudeKm;
}

export function altitudeFromSemiMajor(aKm: number, radiusKm = EARTH_EQUATORIAL_RADIUS_KM): number {
  return aKm - radiusKm;
}

export function presetElements(id: OrbitPresetId): OrbitElements {
  const preset = ORBIT_PRESETS[id];
  return { aKm: semiMajorFromAltitude(preset.altitudeKm), e: preset.e, iDeg: preset.iDeg };
}

function readNumber(value: string | null | undefined): number | null {
  if (value == null) return null;
  const trimmed = value.trim();
  if (trimmed === "") return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export interface OrbitQuery {
  orbit?: string | null;
  altitude?: string | null;
  a?: string | null;
  e?: string | null;
  i?: string | null;
}

/**
 * Resolve embed / iframe inputs.
 * Order: LEO default, then a named preset, then altitude (if `a` is absent), then a, e, i.
 * Non-numeric values fall back to the value already chosen. Out-of-range numbers are clamped.
 */
export function parseOrbitQuery(query: OrbitQuery): ParsedOrbit {
  const adjustments: string[] = [];
  const presetToken = (query.orbit ?? "").trim().toUpperCase();
  const preset = presetToken === "LEO" || presetToken === "MEO" || presetToken === "GEO" ? presetToken : null;
  if (query.orbit != null && query.orbit.trim() !== "" && !preset) adjustments.push("orbit");

  let elements = presetElements(preset ?? DEFAULT_PRESET);
  let activePreset: OrbitPresetId | null = preset ?? DEFAULT_PRESET;

  const altitude = readNumber(query.altitude ?? null);
  const aRaw = readNumber(query.a ?? null);
  const eRaw = readNumber(query.e ?? null);
  const iRaw = readNumber(query.i ?? null);

  if (query.altitude != null && query.altitude.trim() !== "" && altitude == null) adjustments.push("altitude");
  if (query.a != null && query.a.trim() !== "" && aRaw == null) adjustments.push("a");
  if (query.e != null && query.e.trim() !== "" && eRaw == null) adjustments.push("e");
  if (query.i != null && query.i.trim() !== "" && iRaw == null) adjustments.push("i");

  if (aRaw == null && altitude != null) {
    const aKm = clamp(semiMajorFromAltitude(altitude), minSemiMajorAxisKm(), MAX_SEMI_MAJOR_AXIS_KM);
    if (aKm !== semiMajorFromAltitude(altitude)) adjustments.push("altitude");
    elements = { ...elements, aKm };
    activePreset = null;
  }

  if (aRaw != null) {
    const aKm = clamp(aRaw, minSemiMajorAxisKm(), MAX_SEMI_MAJOR_AXIS_KM);
    if (aKm !== aRaw) adjustments.push("a");
    elements = { ...elements, aKm };
    activePreset = null;
  }

  if (eRaw != null) {
    const e = clamp(eRaw, 0, MAX_ECCENTRICITY);
    if (e !== eRaw) adjustments.push("e");
    elements = { ...elements, e };
    activePreset = null;
  }

  if (iRaw != null) {
    const iDeg = clamp(iRaw, 0, 180);
    if (iDeg !== iRaw) adjustments.push("i");
    elements = { ...elements, iDeg };
    activePreset = null;
  }

  if (activePreset && presetMatches(elements, activePreset)) {
    return { elements, preset: activePreset, adjustments };
  }
  return { elements, preset: matchingPreset(elements), adjustments };
}

function presetMatches(elements: OrbitElements, id: OrbitPresetId): boolean {
  const preset = presetElements(id);
  return (
    Math.abs(elements.aKm - preset.aKm) < 1 &&
    Math.abs(elements.e - preset.e) < 1e-6 &&
    Math.abs(elements.iDeg - preset.iDeg) < 0.05
  );
}

export function matchingPreset(elements: OrbitElements): OrbitPresetId | null {
  for (const id of ["LEO", "MEO", "GEO"] as const) {
    if (presetMatches(elements, id)) return id;
  }
  return null;
}

export function parseSearchParams(params: URLSearchParams): ParsedOrbit {
  return parseOrbitQuery({
    orbit: params.get("orbit"),
    altitude: params.get("alt") ?? params.get("altitude"),
    a: params.get("a"),
    e: params.get("e"),
    i: params.get("i"),
  });
}
