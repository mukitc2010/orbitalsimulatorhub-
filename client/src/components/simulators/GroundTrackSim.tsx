import { useEffect, useRef, useState } from "react";
import { EARTH_EQUATORIAL_RADIUS_KM } from "../../lib/orbital/constants";
import { COASTS } from "../../lib/orbital/coastline";
import {
  footprintHalfAngleRad,
  footprintRadiusKm,
  footprintRing,
  groundTrackSamples,
  subsatellitePoint,
} from "../../lib/orbital/groundTrack";
import { meanMotionRadS, orbitalPeriodSeconds } from "../../lib/orbital/kepler";
import { useSimLoop } from "./useSimLoop";

export interface GroundTrackSimProps {
  initialAltitudeKm?: number;
  initialInclinationDeg?: number;
  initialMinElevationDeg?: number;
  title?: string;
}

const PRESETS = [
  { id: "ISS", altitudeKm: 408, inclinationDeg: 51.6, elevation: 10 },
  { id: "Starlink", altitudeKm: 550, inclinationDeg: 53, elevation: 25 },
  { id: "GPS", altitudeKm: 20200, inclinationDeg: 55, elevation: 5 },
  { id: "GEO", altitudeKm: 35786, inclinationDeg: 0, elevation: 5 },
] as const;

export function GroundTrackSim({
  initialAltitudeKm = 408,
  initialInclinationDeg = 51.6,
  initialMinElevationDeg = 10,
  title = "Ground track and coverage",
}: GroundTrackSimProps) {
  const [altitudeKm, setAltitudeKm] = useState(initialAltitudeKm);
  const [inclinationDeg, setInclinationDeg] = useState(initialInclinationDeg);
  const [elevationDeg, setElevationDeg] = useState(initialMinElevationDeg);
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useSimLoop(rootRef, (dt) => {
    timeRef.current += dt * 240;
    setTime(timeRef.current);
  }, playing);

  const aKm = EARTH_EQUATORIAL_RADIUS_KM + altitudeKm;
  const period = orbitalPeriodSeconds(aKm);
  const half = footprintHalfAngleRad(altitudeKm, elevationDeg);
  const radiusKm = footprintRadiusKm(altitudeKm, elevationDeg);
  const n = meanMotionRadS(aKm);
  const u = n * time;
  const sub = subsatellitePoint((inclinationDeg * Math.PI) / 180, u, 0, (7.292115e-5) * time);
  const track = groundTrackSamples({ altitudeKm, inclinationDeg, samples: 240 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 360;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const xOf = (lonDeg: number) => ((lonDeg + 180) / 360) * width;
    const yOf = (latDeg: number) => ((90 - latDeg) / 180) * height;
    ctx.fillStyle = "#0b1d33";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(148,163,184,0.25)";
    ctx.lineWidth = 1;
    for (const lon of [-120, -60, 0, 60, 120]) {
      ctx.beginPath();
      ctx.moveTo(xOf(lon), 0);
      ctx.lineTo(xOf(lon), height);
      ctx.stroke();
    }
    for (const lat of [-60, -30, 0, 30, 60]) {
      ctx.beginPath();
      ctx.moveTo(0, yOf(lat));
      ctx.lineTo(width, yOf(lat));
      ctx.stroke();
    }
    ctx.fillStyle = "#14532d";
    for (const coast of COASTS) {
      ctx.beginPath();
      coast.forEach(([lon, lat], index) => {
        const x = xOf(lon);
        const y = yOf(lat);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    track.forEach((point, index) => {
      const x = xOf((point.lonRad * 180) / Math.PI);
      const y = yOf((point.latRad * 180) / Math.PI);
      if (index === 0) ctx.moveTo(x, y);
      else {
        const prev = track[index - 1];
        if (Math.abs(point.lonRad - prev.lonRad) > Math.PI) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();
    if (half > 0) {
      const ring = footprintRing(sub.latRad, sub.lonRad, half, 64);
      ctx.beginPath();
      ctx.fillStyle = "rgba(34, 211, 238, 0.28)";
      ring.forEach((point, index) => {
        const x = xOf((point.lonRad * 180) / Math.PI);
        const y = yOf((point.latRad * 180) / Math.PI);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(xOf((sub.lonRad * 180) / Math.PI), yOf((sub.latRad * 180) / Math.PI), 4, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
  }, [altitudeKm, inclinationDeg, half, sub.latRad, sub.lonRad, track]);

  return (
    <section ref={rootRef} className="rounded-xl border-2 border-[var(--accent-cyan)]/50 bg-white p-4 shadow-sm space-y-3" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((item) => (
            <button key={item.id} type="button" className="min-h-11 px-3 rounded-lg text-sm bg-slate-100" onClick={() => { setAltitudeKm(item.altitudeKm); setInclinationDeg(item.inclinationDeg); setElevationDeg(item.elevation); }}>
              {item.id}
            </button>
          ))}
          <button type="button" className="min-h-11 px-3 rounded-lg text-sm bg-slate-800 text-white" aria-pressed={playing} onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Play"}</button>
        </div>
      </div>
      <canvas ref={canvasRef} className="w-full h-64 sm:h-80 rounded-lg" role="img" aria-label="Equirectangular world map with the satellite ground track and coverage footprint." />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-slate-700" aria-live="polite">
        <p><span className="block text-xs text-slate-500">Period</span><strong>{(period / 60).toFixed(1)} min</strong></p>
        <p><span className="block text-xs text-slate-500">Footprint radius</span><strong>{radiusKm.toFixed(0)} km</strong></p>
        <p><span className="block text-xs text-slate-500">Earth central angle</span><strong>{((half * 180) / Math.PI).toFixed(1)}°</strong></p>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 text-sm">
        <label>Altitude {altitudeKm.toLocaleString("en-US")} km<input className="w-full min-h-11" type="range" min={160} max={40000} value={altitudeKm} onChange={(e) => setAltitudeKm(Number(e.target.value))} /></label>
        <label>Inclination {inclinationDeg.toFixed(1)}°<input className="w-full min-h-11" type="range" min={0} max={180} step={0.1} value={inclinationDeg} onChange={(e) => setInclinationDeg(Number(e.target.value))} /></label>
        <label>Min elevation {elevationDeg.toFixed(0)}°<input className="w-full min-h-11" type="range" min={0} max={80} value={elevationDeg} onChange={(e) => setElevationDeg(Number(e.target.value))} /></label>
      </div>
      <p className="text-xs text-slate-500">Schematic equirectangular map. The footprint is the spherical cap where the satellite is above the chosen elevation. GEO with zero inclination stays near one longitude because its period matches the sidereal day. Drag and J2 are not included.</p>
    </section>
  );
}
