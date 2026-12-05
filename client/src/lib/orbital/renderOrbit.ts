import { EARTH_EQUATORIAL_RADIUS_KM } from "./constants";
import { keplerianState, periapsisRadiusKm, sampleOrbitEci, type KeplerElements } from "./kepler";

export interface ProjectedPoint {
  x: number;
  y: number;
  depth: number;
}

const YAW = 0.55;
const PITCH = 0.62;

export function projectKm(xKm: number, yKm: number, zKm: number): ProjectedPoint {
  const cY = Math.cos(YAW);
  const sY = Math.sin(YAW);
  const cP = Math.cos(PITCH);
  const sP = Math.sin(PITCH);
  const x1 = xKm * cY - yKm * sY;
  const y1 = xKm * sY + yKm * cY;
  const y2 = y1 * cP - zKm * sP;
  const z2 = y1 * sP + zKm * cP;
  return { x: x1, y: -z2, depth: y2 };
}

export function drawOrbitScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elements: KeplerElements,
): void {
  const a = elements.aKm;
  const e = elements.e;
  const samples = sampleOrbitEci(elements, 220);
  const projected = samples.map((p) => projectKm(p.xKm, p.yKm, p.zKm));
  const earth = projectKm(0, 0, 0);
  let maxExtent = EARTH_EQUATORIAL_RADIUS_KM;
  for (const p of projected) {
    maxExtent = Math.max(maxExtent, Math.hypot(p.x - earth.x, p.y - earth.y));
  }
  const pad = 28;
  const scale = (Math.min(width, height) / 2 - pad) / maxExtent;

  const toScreen = (p: ProjectedPoint) => ({
    sx: width / 2 + (p.x - earth.x) * scale,
    sy: height / 2 + (p.y - earth.y) * scale,
    depth: p.depth,
  });

  ctx.clearRect(0, 0, width, height);
  const sky = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, Math.max(width, height) / 1.2);
  sky.addColorStop(0, "#132033");
  sky.addColorStop(1, "#070b14");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const equator = [];
  for (let i = 0; i <= 120; i += 1) {
    const ang = (i / 120) * Math.PI * 2;
    equator.push(toScreen(projectKm(a * Math.cos(ang), a * Math.sin(ang), 0)));
  }
  ctx.beginPath();
  ctx.setLineDash([4, 5]);
  equator.forEach((p, i) => (i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
  ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.setLineDash([]);

  const orbit = projected.map(toScreen);
  ctx.beginPath();
  orbit.forEach((p, i) => (i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
  ctx.strokeStyle = "#67e8f9";
  ctx.lineWidth = 2;
  ctx.stroke();

  const earthRadiusPx = Math.max(6, EARTH_EQUATORIAL_RADIUS_KM * scale);
  const earthScreen = toScreen(earth);
  const globe = ctx.createRadialGradient(
    earthScreen.sx - earthRadiusPx * 0.35,
    earthScreen.sy - earthRadiusPx * 0.35,
    earthRadiusPx * 0.2,
    earthScreen.sx,
    earthScreen.sy,
    earthRadiusPx,
  );
  globe.addColorStop(0, "#7dd3fc");
  globe.addColorStop(0.55, "#1d4ed8");
  globe.addColorStop(1, "#0f172a");
  ctx.beginPath();
  ctx.arc(earthScreen.sx, earthScreen.sy, earthRadiusPx, 0, Math.PI * 2);
  ctx.fillStyle = globe;
  ctx.fill();

  const nu = elements.trueAnomalyDeg ?? 0;
  const sat = keplerianState({ ...elements, trueAnomalyDeg: nu });
  const satScreen = toScreen(projectKm(sat.xKm, sat.yKm, sat.zKm));
  ctx.beginPath();
  ctx.arc(satScreen.sx, satScreen.sy, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#f8fafc";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#22d3ee";
  ctx.stroke();

  if (periapsisRadiusKm(a, e) < EARTH_EQUATORIAL_RADIUS_KM) {
    ctx.fillStyle = "#fecaca";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText("Perigee intersects Earth", 12, height - 14);
  }
}
