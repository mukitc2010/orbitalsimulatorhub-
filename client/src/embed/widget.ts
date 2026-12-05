import { EARTH_EQUATORIAL_RADIUS_KM } from "../lib/orbital/constants";
import {
  altitudeFromSemiMajor,
  matchingPreset,
  parseOrbitQuery,
  presetElements,
  type OrbitElements,
  type OrbitPresetId,
  type ParsedOrbit,
} from "../lib/orbital/elements";
import {
  apoapsisRadiusKm,
  orbitalPeriodSeconds,
  periapsisRadiusKm,
  trueAnomalyFromMean,
  visVivaKmS,
} from "../lib/orbital/kepler";
import { drawOrbitScene } from "../lib/orbital/renderOrbit";

export interface WidgetOptions {
  orbit?: string | null;
  altitude?: string | null;
  a?: string | null;
  e?: string | null;
  i?: string | null;
  theme?: string | null;
  width?: string | null;
  height?: string | null;
}

export interface WidgetHandle {
  destroy: () => void;
  getElements: () => OrbitElements;
}

const CSS = `
:host { all: initial; display: block; width: 100%; font-family: system-ui, -apple-system, Segoe UI, sans-serif; line-height: 1.4; color: #0f172a; }
*, *::before, *::after { box-sizing: border-box; }
.root { border: 1px solid #cbd5e1; border-radius: 12px; background: #f8fafc; padding: 12px; }
.root.dark { background: #0b1220; color: #e2e8f0; border-color: #1e293b; }
.row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
button, input { font: inherit; }
button { min-height: 44px; padding: 8px 14px; border-radius: 8px; border: 1px solid #94a3b8; background: #fff; color: #0f172a; cursor: pointer; }
.dark button { background: #111827; color: #e2e8f0; border-color: #334155; }
button[aria-pressed="true"] { background: #0e7490; color: #fff; border-color: #0e7490; }
button:focus-visible, input:focus-visible { outline: 3px solid #22d3ee; outline-offset: 2px; }
label.slider { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; font-size: 14px; }
input[type="range"] { width: 100%; min-height: 44px; accent-color: #0e7490; }
canvas { width: 100%; height: 200px; display: block; border-radius: 8px; background: #070b14; margin-top: 6px; }
.readout { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 12px; margin: 6px 0 0; font-size: 14px; }
.readout p { margin: 0; }
.readout strong { font-variant-numeric: tabular-nums; }
.credit { margin: 6px 0 0; font-size: 12px; }
.credit a { color: #0e7490; }
.dark .credit a { color: #67e8f9; }
@media (max-width: 520px) { .readout { grid-template-columns: 1fr; } canvas { height: 180px; } }
`;

export function optionsFromDataset(dataset: DOMStringMap): WidgetOptions {
  return {
    orbit: dataset.orbit ?? null,
    altitude: dataset.altitude ?? dataset.alt ?? null,
    a: dataset.a ?? null,
    e: dataset.e ?? null,
    i: dataset.i ?? null,
    theme: dataset.theme ?? null,
    width: dataset.width ?? null,
    height: dataset.height ?? null,
  };
}

export function optionsFromSearch(search: string): WidgetOptions {
  const params = new URLSearchParams(search);
  return {
    orbit: params.get("orbit"),
    altitude: params.get("alt") ?? params.get("altitude"),
    a: params.get("a"),
    e: params.get("e"),
    i: params.get("i"),
    theme: params.get("theme"),
    width: params.get("width"),
    height: params.get("height"),
  };
}

export function resolveOptions(options: WidgetOptions): ParsedOrbit {
  return parseOrbitQuery({
    orbit: options.orbit,
    altitude: options.altitude,
    a: options.a,
    e: options.e,
    i: options.i,
  });
}

function formatPeriod(seconds: number): string {
  const minutes = seconds / 60;
  if (minutes >= 180) return `${(minutes / 60).toFixed(2)} h`;
  return `${minutes.toFixed(1)} min`;
}

export function mountWidget(host: HTMLElement, options: WidgetOptions = {}): WidgetHandle {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  shadow.replaceChildren();
  const style = document.createElement("style");
  style.textContent = CSS;
  const root = document.createElement("div");
  root.className = options.theme === "dark" ? "root dark" : "root";
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", "Orbit Bench orbit visualizer");
  if (options.width) host.style.width = options.width;
  shadow.append(style, root);

  const initial = resolveOptions(options);
  let elements: OrbitElements = { ...initial.elements };
  let preset: OrbitPresetId | null = initial.preset;
  let meanAnomaly = 0;
  let playing = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  let raf = 0;
  let last = 0;
  let readoutAt = 0;

  const presets = document.createElement("div");
  presets.className = "row";
  presets.setAttribute("role", "group");
  presets.setAttribute("aria-label", "Circular orbit presets");
  const buttons = {} as Record<OrbitPresetId, HTMLButtonElement>;
  for (const id of ["LEO", "MEO", "GEO"] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = id;
    button.addEventListener("click", () => {
      elements = presetElements(id);
      preset = id;
      meanAnomaly = 0;
      sync();
      paint(true);
    });
    buttons[id] = button;
    presets.append(button);
  }
  const play = document.createElement("button");
  play.type = "button";
  const syncPlay = () => {
    play.textContent = playing ? "Pause" : "Play";
    play.setAttribute("aria-pressed", playing ? "true" : "false");
  };
  play.addEventListener("click", () => {
    playing = !playing;
    syncPlay();
  });
  syncPlay();
  presets.append(play);

  const sliderLabel = document.createElement("label");
  sliderLabel.className = "slider";
  const sliderText = document.createElement("span");
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "160";
  slider.max = "80000";
  slider.step = "1";
  slider.addEventListener("input", () => {
    elements = { ...elements, aKm: EARTH_EQUATORIAL_RADIUS_KM + Number(slider.value) };
    preset = matchingPreset(elements);
    sync();
    paint(true);
  });
  sliderLabel.append(sliderText, slider);

  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Earth with an inclined orbit. The dashed curve is the equator.");
  if (options.height) canvas.style.height = options.height;

  const live = document.createElement("div");
  live.className = "readout";
  live.setAttribute("aria-live", "polite");

  const credit = document.createElement("p");
  credit.className = "credit";
  const link = document.createElement("a");
  link.href = "https://orbitalsimulatorhub.com";
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Powered by Orbit Bench";
  credit.append(link);
  root.append(presets, sliderLabel, canvas, live, credit);

  const observer = typeof IntersectionObserver === "function"
    ? new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      })
    : null;
  if (observer) observer.observe(host);
  const onHide = () => {
    if (document.hidden) visible = false;
  };
  document.addEventListener("visibilitychange", onHide);

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!playing || !visible || document.hidden) return;
    meanAnomaly += (Math.PI * 2 * dt) / 16;
    paint(now - readoutAt > 250);
    if (now - readoutAt > 250) readoutAt = now;
  };

  function sync() {
    (Object.keys(buttons) as OrbitPresetId[]).forEach((id) => {
      buttons[id].setAttribute("aria-pressed", preset === id ? "true" : "false");
    });
    const altitude = Math.round(altitudeFromSemiMajor(elements.aKm));
    slider.max = String(Math.max(80000, altitude));
    slider.value = String(Math.max(160, altitude));
    const noun = elements.e > 0.001 ? "Semi-major altitude" : "Altitude";
    sliderText.textContent = `${noun}: ${altitude.toLocaleString("en-US")} km`;
  }

  function paint(updateText: boolean) {
    sync();
    const nuDeg = (trueAnomalyFromMean(meanAnomaly, elements.e) * 180) / Math.PI;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const cssWidth = canvas.clientWidth || 640;
      const cssHeight = canvas.clientHeight || 280;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const pxW = Math.max(1, Math.floor(cssWidth * dpr));
      const pxH = Math.max(1, Math.floor(cssHeight * dpr));
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawOrbitScene(ctx, cssWidth, cssHeight, { ...elements, trueAnomalyDeg: nuDeg });
    }
    if (!updateText) return;
    const nu = (nuDeg * Math.PI) / 180;
    const radius = (elements.aKm * (1 - elements.e * elements.e)) / (1 + elements.e * Math.cos(nu));
    const speed = visVivaKmS(radius, elements.aKm);
    const peri = periapsisRadiusKm(elements.aKm, elements.e) - EARTH_EQUATORIAL_RADIUS_KM;
    const apo = apoapsisRadiusKm(elements.aKm, elements.e) - EARTH_EQUATORIAL_RADIUS_KM;
    live.replaceChildren(
      stat("Speed", `${speed.toFixed(2)} km/s`),
      stat("Period", formatPeriod(orbitalPeriodSeconds(elements.aKm))),
      stat("Perigee", `${peri.toFixed(0)} km`),
      stat("Apogee", `${apo.toFixed(0)} km`),
    );
  }

  sync();
  paint(true);
  raf = requestAnimationFrame(frame);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      shadow.replaceChildren();
    },
    getElements: () => ({ ...elements }),
  };
}

function stat(label: string, value: string): HTMLParagraphElement {
  const p = document.createElement("p");
  const name = document.createElement("span");
  name.textContent = `${label}: `;
  const strong = document.createElement("strong");
  strong.textContent = value;
  p.append(name, strong);
  return p;
}

function targetHost(script: HTMLScriptElement): HTMLElement {
  if (script.dataset.target) {
    const found = document.querySelector<HTMLElement>(script.dataset.target);
    if (found) return found;
  }
  const host = document.createElement("div");
  script.insertAdjacentElement("afterend", host);
  return host;
}

export function boot(script: HTMLScriptElement) {
  const pageRoot = document.querySelector<HTMLElement>("[data-orbit-bench-page]");
  const data = script.dataset;
  const hasInlineConfig = Boolean(data.target || data.orbit || data.a || data.e || data.i || data.altitude || data.alt || data.mode);
  if (pageRoot && !hasInlineConfig) {
    const fromUrl = optionsFromSearch(window.location.search);
    mountWidget(pageRoot, { ...fromUrl, theme: data.theme ?? fromUrl.theme, height: data.height ?? fromUrl.height });
    return;
  }
  const options = optionsFromDataset(data);
  if (data.mode === "iframe") {
    const src = new URL("/embed/orbit.html", script.src || window.location.href);
    const params = new URLSearchParams();
    if (options.orbit) params.set("orbit", options.orbit);
    if (options.altitude) params.set("alt", options.altitude);
    if (options.a) params.set("a", options.a);
    if (options.e) params.set("e", options.e);
    if (options.i) params.set("i", options.i);
    if (options.theme) params.set("theme", options.theme);
    src.search = params.toString();
    const frame = document.createElement("iframe");
    frame.src = src.toString();
    frame.title = "Orbit Bench orbit visualizer";
    frame.loading = "lazy";
    frame.style.width = options.width || "100%";
    frame.style.height = options.height || "420px";
    frame.style.border = "0";
    targetHost(script).append(frame);
    return;
  }
  mountWidget(targetHost(script), options);
}
