/** Sitemap URLs the 5 Dec 2026 crawl returned as HTTP 404. Do not list or prerender them. */
export const DEAD_SITEMAP_PATHS = [
  "/blog/from-narrow-ai-to-agi-what-engineering-breakthroughs-are-still-needed-20260703",
  "/blog/how-atomic-clocks-on-gps-satellites-use-quantum-mechanics-20260710",
  "/blog/how-mpc-and-lqr-control-algorithms-keep-satellite-swarms-safe-20260312",
  "/blog/j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260422",
  "/blog/j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260801",
  "/blog/lunar-gateway-construction-and-deep-space-habitation-20260606",
  "/blog/nasa-valkyrie-humanoid-robot-a-decade-of-research-for-mars-missions-20260706",
  "/blog/pontryagin-maximum-principle-explained-for-orbital-maneuvers-20260326",
  "/blog/quantum-entanglement-and-future-space-communication-20260701",
  "/blog/re-entry-physics-surviving-28000-kmh-atmospheric-entry-20260727",
  "/blog/scramjet-engines-air-breathing-propulsion-at-hypersonic-speeds-20260721",
  "/blog/swarm-robotics-for-in-space-assembly-and-orbital-construction-20260516",
  "/blog/swarm-robotics-for-in-space-assembly-and-orbital-construction-20260802",
  "/blog/why-compositional-reasoning-remains-the-hardest-unsolved-agi-challenge-20260412",
] as const;

export const DEAD_SITEMAP_PATH_SET = new Set<string>(DEAD_SITEMAP_PATHS);
