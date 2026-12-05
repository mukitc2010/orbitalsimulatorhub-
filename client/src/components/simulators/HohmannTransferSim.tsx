import { useEffect, useRef, useState } from "react";
import { EARTH_EQUATORIAL_RADIUS_KM, GEO_RADIUS_KM } from "../../lib/orbital/constants";
import { biellipticTransfer, hohmannTransfer } from "../../lib/orbital/transfers";
import { useSimLoop } from "./useSimLoop";

export interface HohmannTransferSimProps {
  initialAltitude1Km?: number;
  initialAltitude2Km?: number;
  title?: string;
}

function hours(seconds: number): string {
  const h = seconds / 3600;
  if (h < 1) return `${(seconds / 60).toFixed(1)} min`;
  return `${h.toFixed(2)} h`;
}

export function HohmannTransferSim({
  initialAltitude1Km = 300,
  initialAltitude2Km = Math.round(GEO_RADIUS_KM - EARTH_EQUATORIAL_RADIUS_KM),
  title = "Hohmann and bi-elliptic transfer",
}: HohmannTransferSimProps) {
  const [alt1, setAlt1] = useState(initialAltitude1Km);
  const [alt2, setAlt2] = useState(initialAltitude2Km);
  const [apoAlt, setApoAlt] = useState(120000);
  const [mode, setMode] = useState<"hohmann" | "bielliptic">("hohmann");
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useSimLoop(rootRef, (dt) => {
    phaseRef.current = (phaseRef.current + dt / 14) % 1;
    setPhase(phaseRef.current);
  }, playing);

  const r1 = EARTH_EQUATORIAL_RADIUS_KM + alt1;
  const r2 = EARTH_EQUATORIAL_RADIUS_KM + alt2;
  const rb = EARTH_EQUATORIAL_RADIUS_KM + apoAlt;
  const hohmann = hohmannTransfer(Math.min(r1, r2), Math.max(r1, r2));
  const bi = rb > Math.max(r1, r2) ? biellipticTransfer(Math.min(r1, r2), Math.max(r1, r2), rb) : null;
  const shown = mode === "bielliptic" && bi ? bi : hohmann;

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
    drawTransfer(ctx, width, height, r1, r2, mode === "bielliptic" ? rb : (r1 + r2) / 2, phase, mode);
  }, [r1, r2, rb, phase, mode]);

  return (
    <section ref={rootRef} className="rounded-xl border-2 border-[var(--accent-cyan)]/50 bg-white p-4 shadow-sm space-y-3" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={mode === "hohmann"} className={`min-h-11 px-3 rounded-lg text-sm ${mode === "hohmann" ? "bg-[var(--accent-cyan)] text-slate-900" : "bg-slate-100"}`} onClick={() => setMode("hohmann")}>Hohmann</button>
          <button type="button" aria-pressed={mode === "bielliptic"} className={`min-h-11 px-3 rounded-lg text-sm ${mode === "bielliptic" ? "bg-[var(--accent-cyan)] text-slate-900" : "bg-slate-100"}`} onClick={() => setMode("bielliptic")}>Bi-elliptic</button>
          <button type="button" className="min-h-11 px-3 rounded-lg text-sm bg-slate-800 text-white" aria-pressed={playing} onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Play"}</button>
        </div>
      </div>
      <canvas ref={canvasRef} className="w-full h-72 rounded-lg bg-slate-950" role="img" aria-label="Animated transfer between two circular Earth orbits." />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-slate-700" aria-live="polite">
        {"dv3KmS" in shown ? (
          <>
            <p><span className="block text-xs text-slate-500">Δv₁</span><strong>{shown.dv1KmS.toFixed(3)} km/s</strong></p>
            <p><span className="block text-xs text-slate-500">Δv₂</span><strong>{shown.dv2KmS.toFixed(3)} km/s</strong></p>
            <p><span className="block text-xs text-slate-500">Δv₃</span><strong>{shown.dv3KmS.toFixed(3)} km/s</strong></p>
          </>
        ) : (
          <>
            <p><span className="block text-xs text-slate-500">Δv₁</span><strong>{hohmann.dv1KmS.toFixed(3)} km/s</strong></p>
            <p><span className="block text-xs text-slate-500">Δv₂</span><strong>{hohmann.dv2KmS.toFixed(3)} km/s</strong></p>
            <p><span className="block text-xs text-slate-500">Burns</span><strong>2</strong></p>
          </>
        )}
        <p><span className="block text-xs text-slate-500">Total Δv</span><strong>{shown.totalDvKmS.toFixed(3)} km/s</strong></p>
        <p><span className="block text-xs text-slate-500">Time of flight</span><strong>{hours(shown.tofSeconds)}</strong></p>
      </div>
      <p className="text-sm text-slate-600">Hohmann total {hohmann.totalDvKmS.toFixed(2)} km/s in {hours(hohmann.tofSeconds)}.{bi ? ` Bi-elliptic via ${apoAlt.toLocaleString("en-US")} km apoapsis: ${bi.totalDvKmS.toFixed(2)} km/s in ${hours(bi.tofSeconds)}.` : " Raise the bi-elliptic apoapsis above both orbits to compare."}</p>
      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <label>Inner altitude {alt1.toLocaleString("en-US")} km<input className="w-full min-h-11" type="range" min={160} max={2000} value={alt1} onChange={(e) => setAlt1(Number(e.target.value))} /></label>
        <label>Outer altitude {alt2.toLocaleString("en-US")} km<input className="w-full min-h-11" type="range" min={2000} max={60000} step={10} value={alt2} onChange={(e) => setAlt2(Number(e.target.value))} /></label>
        {mode === "bielliptic" && (
          <label className="sm:col-span-2">Intermediate apoapsis altitude {apoAlt.toLocaleString("en-US")} km<input className="w-full min-h-11" type="range" min={40000} max={300000} step={1000} value={apoAlt} onChange={(e) => setApoAlt(Number(e.target.value))} /></label>
        )}
      </div>
      <button type="button" className="min-h-11 px-3 rounded-lg text-sm bg-slate-100" onClick={() => { setAlt1(300); setAlt2(Math.round(GEO_RADIUS_KM - EARTH_EQUATORIAL_RADIUS_KM)); setMode("hohmann"); }}>LEO 300 km → GEO preset</button>
      <p className="text-xs text-slate-500">Coplanar circular orbits, impulsive burns, two-body Earth. A 300 km to GEO Hohmann is about 3.9 km/s. Bi-elliptic costs more Δv on this ratio and only wins for much larger radius ratios.</p>
    </section>
  );
}

function drawTransfer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  r1: number,
  r2: number,
  far: number,
  phase: number,
  mode: "hohmann" | "bielliptic",
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#070b14";
  ctx.fillRect(0, 0, width, height);
  const maxR = Math.max(r1, r2, far);
  const scale = (Math.min(width, height) / 2 - 24) / maxR;
  const cx = width / 2;
  const cy = height / 2;
  const ring = (radius: number, color: string) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };
  ring(EARTH_EQUATORIAL_RADIUS_KM, "#1d4ed8");
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(8, EARTH_EQUATORIAL_RADIUS_KM * scale), 0, Math.PI * 2);
  ctx.fillStyle = "#1d4ed8";
  ctx.fill();
  ring(Math.min(r1, r2), "#94a3b8");
  ring(Math.max(r1, r2), "#94a3b8");
  const inner = Math.min(r1, r2);
  const outer = Math.max(r1, r2);
  ctx.beginPath();
  if (mode === "hohmann") {
    ctx.ellipse(cx + ((outer - inner) / 2) * scale, cy, ((inner + outer) / 2) * scale, Math.sqrt(inner * outer) * scale, 0, Math.PI, 0, true);
  } else {
    ctx.ellipse(cx + ((far - inner) / 2) * scale, cy, ((inner + far) / 2) * scale, Math.sqrt(inner * far) * scale, 0, Math.PI, 0, true);
  }
  ctx.strokeStyle = "#67e8f9";
  ctx.lineWidth = 2;
  ctx.stroke();
  const angle = phase * Math.PI;
  const a = mode === "hohmann" ? (inner + outer) / 2 : (inner + far) / 2;
  const other = mode === "hohmann" ? outer : far;
  const e = (other - inner) / (other + inner);
  const r = (a * (1 - e * e)) / (1 + e * Math.cos(Math.PI - angle));
  const x = cx + r * scale * Math.cos(Math.PI - angle);
  const y = cy + r * scale * Math.sin(Math.PI - angle) * (Math.sqrt(1 - e * e));
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
}
