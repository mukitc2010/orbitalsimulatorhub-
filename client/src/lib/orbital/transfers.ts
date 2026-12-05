import { MU_EARTH_KM3_S2 } from "./constants";

export interface HohmannResult {
  r1Km: number;
  r2Km: number;
  transferAKm: number;
  dv1KmS: number;
  dv2KmS: number;
  totalDvKmS: number;
  tofSeconds: number;
  vCircular1KmS: number;
  vCircular2KmS: number;
  vTransferPeriKmS: number;
  vTransferApoKmS: number;
}

export interface BiellipticResult {
  r1Km: number;
  r2Km: number;
  rbKm: number;
  dv1KmS: number;
  dv2KmS: number;
  dv3KmS: number;
  totalDvKmS: number;
  tofSeconds: number;
}

function assertPositive(name: string, value: number) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive finite number`);
  }
}

/** Two-burn transfer between circular orbits. Works in either direction. */
export function hohmannTransfer(r1Km: number, r2Km: number, mu = MU_EARTH_KM3_S2): HohmannResult {
  assertPositive("r1", r1Km);
  assertPositive("r2", r2Km);
  assertPositive("mu", mu);
  const transferAKm = (r1Km + r2Km) / 2;
  const vCircular1KmS = Math.sqrt(mu / r1Km);
  const vCircular2KmS = Math.sqrt(mu / r2Km);
  const vTransferPeriKmS = Math.sqrt(mu * (2 / r1Km - 1 / transferAKm));
  const vTransferApoKmS = Math.sqrt(mu * (2 / r2Km - 1 / transferAKm));
  const dv1KmS = Math.abs(vTransferPeriKmS - vCircular1KmS);
  const dv2KmS = Math.abs(vCircular2KmS - vTransferApoKmS);
  const tofSeconds = Math.PI * Math.sqrt(transferAKm ** 3 / mu);
  return {
    r1Km,
    r2Km,
    transferAKm,
    dv1KmS,
    dv2KmS,
    totalDvKmS: dv1KmS + dv2KmS,
    tofSeconds,
    vCircular1KmS,
    vCircular2KmS,
    vTransferPeriKmS,
    vTransferApoKmS,
  };
}

/**
 * Three-burn bi-elliptic transfer via an intermediate apoapsis rb.
 * rb should sit beyond both circular radii for the classic comparison.
 */
export function biellipticTransfer(r1Km: number, r2Km: number, rbKm: number, mu = MU_EARTH_KM3_S2): BiellipticResult {
  assertPositive("r1", r1Km);
  assertPositive("r2", r2Km);
  assertPositive("rb", rbKm);
  assertPositive("mu", mu);
  const a1 = (r1Km + rbKm) / 2;
  const a2 = (r2Km + rbKm) / 2;
  const v1 = Math.sqrt(mu / r1Km);
  const v2 = Math.sqrt(mu / r2Km);
  const vPeri1 = Math.sqrt(mu * (2 / r1Km - 1 / a1));
  const vApo1 = Math.sqrt(mu * (2 / rbKm - 1 / a1));
  const vApo2 = Math.sqrt(mu * (2 / rbKm - 1 / a2));
  const vPeri2 = Math.sqrt(mu * (2 / r2Km - 1 / a2));
  const dv1KmS = Math.abs(vPeri1 - v1);
  const dv2KmS = Math.abs(vApo2 - vApo1);
  const dv3KmS = Math.abs(v2 - vPeri2);
  const tofSeconds = Math.PI * (Math.sqrt(a1 ** 3 / mu) + Math.sqrt(a2 ** 3 / mu));
  return { r1Km, r2Km, rbKm, dv1KmS, dv2KmS, dv3KmS, totalDvKmS: dv1KmS + dv2KmS + dv3KmS, tofSeconds };
}
