/**
 * Build-time prerender. Runs after `vite build`.
 * Each content route gets its own dist/<route>/index.html with a unique head and the
 * server-rendered page body. 3D canvases are stubbed so WebGL is not required.
 */
import { createServer } from "vite";
import { JSDOM } from "jsdom";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
process.env.ORBIT_PRERENDER = "1";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");

function installDom() {
  const dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
    url: "https://www.orbitalsimulatorhub.com/",
    pretendToBeVisual: true,
  });
  const { window } = dom;
  const globals = globalThis as typeof globalThis & Record<string, unknown>;
  globals.window = window;
  globals.document = window.document;
  globals.self = window;
  for (const key of ["HTMLElement", "SVGElement", "Element", "Node", "DocumentFragment", "MutationObserver", "HTMLCanvasElement"]) {
    try {
      Object.defineProperty(globals, key, { value: window[key as keyof Window], configurable: true });
    } catch {
      /* Node already exposes some of these as getters. */
    }
  }
  globals.requestAnimationFrame = (cb: FrameRequestCallback) => window.setTimeout(() => cb(Date.now()), 16);
  globals.cancelAnimationFrame = (id: number) => window.clearTimeout(id);
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() { return false; },
  });
}

installDom();

const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

const renderMod = await vite.ssrLoadModule("/src/prerender/renderRoute.tsx") as {
  renderRoute: (path: string) => Promise<string>;
};
const seoMod = await vite.ssrLoadModule("/src/seo/contentRoutes.ts") as {
  contentPaths: () => string[];
  getContentMeta: (path: string) => { path: string; title: string; description: string; h1: string } | null;
};
const headMod = await vite.ssrLoadModule("/src/seo/applyHead.ts") as {
  applyRouteHead: (html: string, meta: { path: string; title: string; description: string; h1: string }) => string;
  applyRouteBody: (html: string, meta: { path: string; title: string; description: string; h1: string }, body: string) => string;
};

const template = readFileSync(path.join(dist, "index.html"), "utf8");
const paths = seoMod.contentPaths();
const failures: string[] = [];
let wrote = 0;

for (const route of paths) {
  const meta = seoMod.getContentMeta(route) ?? {
    path: route,
    title: `${route.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "Page"} | Orbit Bench`,
    description: "Lesson text for this Orbital Simulator Hub page. The interactive orbit views need JavaScript.",
    h1: route.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "Page",
  };
  let body = "";
  try {
    body = await renderMod.renderRoute(route);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push(`${route}: ${message}`);
    body = `<article><h1>${meta.h1}</h1><p>${meta.description}</p></article>`;
  }
  if (!body.includes("<h1")) {
    body = `<h1>${meta.h1}</h1>${body}`;
  }
  let html = headMod.applyRouteHead(template, meta);
  html = headMod.applyRouteBody(html, meta, body);
  const dir = path.join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), html);
  wrote += 1;
  if (wrote % 50 === 0) console.log(`prerendered ${wrote}/${paths.length}`);
}

await vite.close();
writeFileSync(path.join(dist, "prerender-failures.txt"), failures.join("\n"));
console.log(`prerendered ${wrote} routes, ${failures.length} render fallbacks`);
if (failures.length) console.log(failures.slice(0, 15).join("\n"));
