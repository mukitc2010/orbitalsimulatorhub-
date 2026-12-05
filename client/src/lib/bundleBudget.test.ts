import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const srcRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const entry = join(srcRoot, "main.tsx");

const STATIC_IMPORT = /(?:import|export)\s+(?:type\s+)?(?:[^'"\n]*?\sfrom\s+)?["']([^"']+)["']/g;
const DYNAMIC_IMPORT = /import\s*\(\s*["']([^"']+)["']\s*\)/g;

function resolveImport(fromFile: string, spec: string): string | null {
  if (spec === "three" || spec.startsWith("@react-three/")) return spec;
  if (spec.startsWith("@/")) return join(srcRoot, spec.slice(2));
  if (!spec.startsWith(".")) return null;
  const base = resolve(dirname(fromFile), spec);
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")]) {
    try {
      readFileSync(candidate, "utf8");
      return candidate;
    } catch {
      // try the next extension
    }
  }
  return null;
}

function staticGraph(start: string): Map<string, string> {
  const seen = new Map<string, string>();
  const queue = [start];
  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file) || file === "three" || file.startsWith("@react-three/")) continue;
    let source = "";
    try {
      source = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    seen.set(file, source);
    const withoutDynamics = source.replace(DYNAMIC_IMPORT, "").replace(/import\s+type\s+[\s\S]*?from\s+["'][^"']+["'];?/g, "");
    for (const match of withoutDynamics.matchAll(STATIC_IMPORT)) {
      const next = resolveImport(file, match[1]);
      if (next && !seen.has(next)) queue.push(next);
    }
  }
  return seen;
}

it("keeps three.js out of the initial route graph", () => {
  const files = staticGraph(entry);
  for (const [file, source] of files) {
    const withoutDynamics = source.replace(DYNAMIC_IMPORT, "");
    expect(withoutDynamics, file).not.toMatch(/from ["']three["']/);
    expect(withoutDynamics, file).not.toMatch(/from ["']@react-three\//);
  }
});

it("does not load an AdSense script in the document head", () => {
  const html = readFileSync(resolve(srcRoot, "../index.html"), "utf8");
  expect(html).not.toContain("pagead2.googlesyndication.com");
  expect(html).not.toContain("adsbygoogle");
});

it("ships only Organization and FAQPage JSON-LD, with a short keywords list", () => {
  const html = readFileSync(resolve(srcRoot, "../index.html"), "utf8");
  expect(html).not.toContain("citation_");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  expect(blocks).toHaveLength(2);
  expect(blocks[0]).toContain('"@type": "Organization"');
  expect(blocks[1]).toContain('"@type": "FAQPage"');
  const keywords = html.match(/name="keywords" content="([^"]*)"/)?.[1] ?? "";
  const terms = keywords.split(",").map((term) => term.trim()).filter(Boolean);
  expect(terms.length).toBeGreaterThanOrEqual(10);
  expect(terms.length).toBeLessThanOrEqual(15);
});

it("turns production sourcemaps off", () => {
  const config = readFileSync(resolve(srcRoot, "../../vite.config.ts"), "utf8");
  expect(config).toContain("sourcemap: false");
});
