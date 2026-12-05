import { useEffect, useMemo, useRef, useState } from "react";
import { earthMoonMassRatio, effectivePotential, lagrangePoints, type LagrangePoint } from "../../lib/orbital/cr3bp";
import { EARTH_MOON_DISTANCE_KM } from "../../lib/orbital/constants";

export interface LagrangeSimProps {
  title?: string;
}

export function LagrangeSim({ title = "Earth–Moon Lagrange points" }: LagrangeSimProps) {
  const points = useMemo(() => lagrangePoints(), []);
  const [selected, setSelected] = useState<LagrangePoint["id"]>("L1");
  const [showContours, setShowContours] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const point = points.find((item) => item.id === selected) ?? points[0];
  const mu = earthMoonMassRatio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 420;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const xMin = -1.6;
    const xMax = 1.6;
    const yMax = 1.35;
    const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
    const sy = (y: number) => ((yMax - y) / (2 * yMax)) * height;
    ctx.fillStyle = "#070b14";
    ctx.fillRect(0, 0, width, height);

    if (showContours) {
      const cols = 160;
      const rows = 110;
      const field: number[] = [];
      for (let j = 0; j < rows; j += 1) {
        for (let i = 0; i < cols; i += 1) {
          const x = xMin + ((xMax - xMin) * i) / (cols - 1);
          const y = yMax - (2 * yMax * j) / (rows - 1);
          const r1 = Math.hypot(x + mu, y);
          const r2 = Math.hypot(x - 1 + mu, y);
          field.push(r1 < 0.03 || r2 < 0.02 ? Number.NaN : 2 * effectivePotential(x, y, mu));
        }
      }
      const levels = points.map((item) => item.jacobi);
      const colors = ["rgba(103,232,249,0.9)", "rgba(167,139,250,0.9)", "rgba(251,191,36,0.8)", "rgba(74,222,128,0.7)", "rgba(74,222,128,0.7)"];
      levels.forEach((level, levelIndex) => {
        ctx.strokeStyle = colors[levelIndex] ?? "#fff";
        ctx.lineWidth = 1;
        for (let j = 0; j < rows - 1; j += 1) {
          for (let i = 0; i < cols - 1; i += 1) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i];
            const d = field[(j + 1) * cols + i + 1];
            if (![a, b, c, d].every(Number.isFinite)) continue;
            const cross = (a - level) * (b - level) < 0 || (a - level) * (c - level) < 0 || (b - level) * (d - level) < 0;
            if (!cross) continue;
            const x = xMin + ((xMax - xMin) * (i + 0.5)) / (cols - 1);
            const y = yMax - (2 * yMax * (j + 0.5)) / (rows - 1);
            ctx.fillStyle = colors[levelIndex] ?? "#fff";
            ctx.fillRect(sx(x), sy(y), 1.4, 1.4);
          }
        }
      });
    }

    const earthX = sx(-mu);
    const moonX = sx(1 - mu);
    const midY = sy(0);
    ctx.beginPath();
    ctx.arc(earthX, midY, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(moonX, midY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#e2e8f0";
    ctx.fill();
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText("Earth", earthX - 16, midY + 22);
    ctx.fillText("Moon", moonX - 14, midY + 18);

    for (const item of points) {
      ctx.beginPath();
      ctx.arc(sx(item.x), sy(item.y), item.id === selected ? 7 : 4, 0, Math.PI * 2);
      ctx.fillStyle = item.id === selected ? "#fbbf24" : "#f8fafc";
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(item.id, sx(item.x) + 8, sy(item.y) - 6);
    }
  }, [mu, point, points, selected, showContours]);

  return (
    <section className="rounded-xl border-2 border-[var(--accent-cyan)]/50 bg-white p-4 shadow-sm space-y-3" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <label className="text-sm flex items-center gap-2 min-h-11">
          <input type="checkbox" checked={showContours} onChange={(event) => setShowContours(event.target.checked)} />
          Zero-velocity curves
        </label>
      </div>
      <canvas ref={canvasRef} className="w-full h-72 sm:h-96 rounded-lg bg-slate-950" role="img" aria-label="Earth-Moon rotating frame with L1 through L5 and zero-velocity curves." />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Lagrange point">
        {points.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === selected} className={`min-h-11 px-3 rounded-lg text-sm ${item.id === selected ? "bg-[var(--accent-cyan)] text-slate-900" : "bg-slate-100"}`} onClick={() => setSelected(item.id)}>
            {item.id}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-2 text-sm text-slate-700" aria-live="polite">
        <p><span className="block text-xs text-slate-500">Distance from Earth</span><strong>{point.distanceFromEarthKm.toLocaleString("en-US", { maximumFractionDigits: 0 })} km</strong></p>
        <p><span className="block text-xs text-slate-500">Jacobi constant</span><strong>{point.jacobi.toFixed(4)}</strong></p>
        <p><span className="block text-xs text-slate-500">Separation used</span><strong>{EARTH_MOON_DISTANCE_KM.toLocaleString("en-US")} km</strong></p>
      </div>
      <p className="text-xs text-slate-500">Circular restricted three-body problem in the rotating frame. Earth is at x = −μ and the Moon at x = 1 − μ, with μ = {mu.toFixed(5)}. L1 sits between them, about 326,000 km from Earth. Contours are the zero-velocity curves of each equilibrium. Bodies are drawn larger than scale.</p>
    </section>
  );
}
