import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const toml = readFileSync(new URL("../../../netlify.toml", import.meta.url), "utf8");

const rules: Array<[string, string]> = [
  ["/learn/quantum-physics-nasa", "/learn/quantum-physics/"],
  ["/learn/astronomy-for-kids", "/learn/nasa-for-kids/"],
  ["/learn/nasa-for-students", "/learn/nasa-for-kids/"],
  ["/simulator/quantum-space-agi", "/quantum-space-agi/sim/"],
  ["/quantum-space-agi", "/research/space-agi-lab/"],
  ["/quantum-space-agi/scenario", "/research/space-agi-lab/"],
  ["/quantum-space-agi/compare", "/research/space-agi-lab/"],
  ["/research/space-agi-doctrine", "/research/space-agi-lab/"],
  ["/research/space-agi-roadmap", "/research/space-agi-lab/"],
  ["/research/space-agi-math", "/research/space-agi-lab/"],
  ["/research/space-agi-explanation", "/research/space-agi-lab/"],
  ["/research/agi-asi-framework", "/research/space-agi-lab/"],
  ["/marketing-ai-agent", "/"],
  ["/platform-blueprint", "/"],
];

function ruleBlock(from: string) {
  const marker = `from = "${from}"`;
  const start = toml.indexOf(marker);
  expect(start, marker).toBeGreaterThan(-1);
  return toml.slice(start, start + 180);
}

it("301s every retired route, including the trailing-slash form", () => {
  for (const [from, to] of rules) {
    for (const path of [from, `${from}/`]) {
      const block = ruleBlock(path);
      expect(block).toContain("status = 301");
      expect(block).toContain(`to = "${to}"`);
    }
  }
});

it("keeps the quantum simulator route and does not 301 it", () => {
  expect(toml).not.toContain('from = "/quantum-space-agi/sim"');
});
