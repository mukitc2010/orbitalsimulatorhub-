import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

it("reserves the simulator stage and paints its heading from the entry shell", () => {
  const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");
  const html = readFileSync(resolve(root, "index.html"), "utf8");
  const stage = readFileSync(resolve(root, "src/pages/Simulator.tsx"), "utf8");
  expect(app).toContain("Orbit Simulator: add LEO, MEO, GEO satellites and watch real physics.");
  expect(app).toContain('id="simulator-stage"');
  expect(app).toContain("Start 3D view");
  expect(stage).toContain('document.getElementById("simulator-stage")');
  expect(html).toContain(".simulator-stage { width: 100%;");
  expect(html).toContain("min-height: 520px");
});

it("gives the blog hero dimensions and does not fade the home title in", () => {
  const hero = readFileSync(resolve(root, "src/components/BlogHero.tsx"), "utf8");
  const home = readFileSync(resolve(root, "src/pages/Home.tsx"), "utf8");
  const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");
  const html = readFileSync(resolve(root, "index.html"), "utf8");
  expect(hero).toContain("width={BLOG_HERO_WIDTH}");
  expect(hero).toContain("height={BLOG_HERO_HEIGHT}");
  expect(hero).toContain('fetchPriority="high"');
  expect(app).toContain("Watch a satellite fall around Earth.");
  expect(app).toContain("lcp-title");
  expect(home).not.toContain("min-h-screen");
  expect(home).not.toContain("animate-fade-in-up");
  expect(home).not.toContain("opacity-0");
  expect(html).toContain(".lcp-title");
  expect(html).toContain("display=optional");
});
