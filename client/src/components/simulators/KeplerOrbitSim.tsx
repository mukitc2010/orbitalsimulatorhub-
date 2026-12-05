import { useEffect, useRef, useState } from "react";
import { EARTH_EQUATORIAL_RADIUS_KM } from "../../lib/orbital/constants";
import {
  ORBIT_PRESETS,
  altitudeFromSemiMajor,
  matchingPreset,
  presetElements,
  semiMajorFromAltitude,
  type OrbitPresetId,
} from "../../lib/orbital/elements";
import {
  apoapsisRadiusKm,
  orbitalPeriodSeconds,
  periapsisRadiusKm,
  trueAnomalyFromMean,
  visVivaKmS,
} from "../../lib/orbital/kepler";
import { drawOrbitScene } from "../../lib/orbital/renderOrbit";
import { useSimLoop } from "./useSimLoop";

export interface KeplerOrbitSimProps {
  initialAltitudeKm?: number;
  initialEccentricity?: number;
  initialInclinationDeg?: number;
  initialRaanDeg?: number;
  initialArgPerigeeDeg?: number;
  title?: string;
}

function formatPeriod(seconds: number): string {
  const minutes = seconds / 60;
  if (minutes >= 180) return `${(minutes / 60).toFixed(2)} h`;
  return `${minutes.toFixed(1)} min`;
}

export function KeplerOrbitSim({
  initialAltitudeKm = 400,
  initialEccentricity = 0,
  initialInclinationDeg = 51.6,
  initialRaanDeg = 0,
  initialArgPerigeeDeg = 0,
  title = "Keplerian orbit",
}: KeplerOrbitSimProps) {
  const [altitudeKm, setAltitudeKm] = useState(initialAltitudeKm);
  const [eccentricity, setEccentricity] = useState(initialEccentricity);
  const [inclinationDeg, setInclinationDeg] = useState(initialInclinationDeg);
  const [raanDeg, setRaanDeg] = useState(initialRaanDeg);
  const [argPerigeeDeg, setArgPerigeeDeg] = useState(initialArgPerigeeDeg);
  const [playing, setPlaying] = useState(true);
  const [meanAnomaly, setMeanAnomaly] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anomalyRef = useRef(0);
  anomalyRef.current = meanAnomaly;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setPlaying(false);
  }, []);

  useSimLoop(rootRef, (dt) => {
    anomalyRef.current += (Math.PI * 2 * dt) / 18;
    setMeanAnomaly(anomalyRef.current);
  }, playing);

  const aKm = semiMajorFromAltitude(altitudeKm);
  const e = eccentricity;
  const nu = trueAnomalyFromMean(meanAnomaly, e);
  const radius = (aKm * (1 - e * e)) / (1 + e * Math.cos(nu));
  const speed = visVivaKmS(radius, aKm);
  const period = orbitalPeriodSeconds(aKm);
  const peri = periapsisRadiusKm(aKm, e) - EARTH_EQUATORIAL_RADIUS_KM;
  const apo = apoapsisRadiusKm(aKm, e) - EARTH_EQUATORIAL_RADIUS_KM;
  const preset = matchingPreset({ aKm, e, iDeg: inclinationDeg });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.clientWidth || 640;
    const height = canvas.clientHeight || 320;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawOrbitScene(ctx, width, height, {
      aKm,
      e,
      iDeg: inclinationDeg,
      raanDeg,
      argPerigeeDeg,
      trueAnomalyDeg: (nu * 180) / Math.PI,
    });
  }, [aKm, e, inclinationDeg, raanDeg, argPerigeeDeg, nu]);

  const applyPreset = (id: OrbitPresetId) => {
    const next = presetElements(id);
    setAltitudeKm(Math.round(altitudeFromSemiMajor(next.aKm)));
    setEccentricity(next.e);
    setInclinationDeg(next.iDeg);
    setRaanDeg(0);
    setArgPerigeeDeg(0);
    setMeanAnomaly(0);
  };

  return (
    <section ref={rootRef} className="rounded-xl border-2 border-[var(--accent-cyan)]/50 bg-white p-4 shadow-sm space-y-3" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Presets">
          {(Object.keys(ORBIT_PRESETS) as OrbitPresetId[]).map((id) => (
            <button key={id} type="button" aria-pressed={preset === id} onClick={() => applyPreset(id)} className={`min-h-11 px-3 py-2 rounded-lg text-sm font-medium ${preset === id ? "bg-[var(--accent-cyan)] text-slate-900" : "bg-slate-100 text-slate-700"}`}>
              {id}
            </button>
          ))}
          <button type="button" className="min-h-11 px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 text-white" aria-pressed={playing} onClick={() => setPlaying((v) => !v)}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <canvas ref={canvasRef} className="w-full h-72 rounded-lg bg-slate-950" role="img" aria-label="Keplerian orbit around Earth. The dashed curve is the equator, so inclination tilts the orbit away from it." />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-slate-700" aria-live="polite">
        <p><span className="block text-xs text-slate-500">Speed now</span><strong>{speed.toFixed(2)} km/s</strong></p>
        <p><span className="block text-xs text-slate-500">Period</span><strong>{formatPeriod(period)}</strong></p>
        <p><span className="block text-xs text-slate-500">Perigee altitude</span><strong>{peri.toFixed(0)} km</strong></p>
        <p><span className="block text-xs text-slate-500">Apogee altitude</span><strong>{apo.toFixed(0)} km</strong></p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
        <Slider label="Semi-major altitude" value={altitudeKm} min={160} max={50000} unit="km" onChange={setAltitudeKm} />
        <Slider label="Eccentricity" value={eccentricity} min={0} max={0.9} step={0.01} onChange={setEccentricity} />
        <Slider label="Inclination" value={inclinationDeg} min={0} max={180} unit="°" onChange={setInclinationDeg} />
        <Slider label="Argument of perigee" value={argPerigeeDeg} min={0} max={360} unit="°" onChange={setArgPerigeeDeg} />
        <Slider label="RAAN" value={raanDeg} min={0} max={360} unit="°" onChange={setRaanDeg} />
      </div>
      <p className="text-xs text-slate-500">Two-body Earth, μ = 398,600.4418 km³/s², equatorial radius 6,378.137 km. Speed is vis-viva at the moving satellite. The animation is sped up; the numbers are the physical orbit.</p>
    </section>
  );
}

function Slider({ label, value, min, max, step = 1, unit = "", onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <label htmlFor={id} className="block">
      <span className="flex justify-between"><span>{label}</span><span>{value.toFixed(step < 1 ? 2 : 0)}{unit}</span></span>
      <input id={id} className="w-full min-h-11" type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}
