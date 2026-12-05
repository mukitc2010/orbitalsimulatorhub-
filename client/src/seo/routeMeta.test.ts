import { describe, expect, it } from "vitest";
import { applyRouteHead } from "./applyHead";
import { contentPaths } from "./contentRoutes";
import { DEAD_SITEMAP_PATHS } from "./deadUrls";
import { canonicalUrl, getRouteMeta } from "./routeMeta";

const shell = `<!doctype html><html><head>
<title>HOME TITLE</title>
<meta name="title" content="HOME TITLE">
<meta name="description" content="HOME DESC">
<meta property="og:title" content="HOME TITLE">
<meta property="og:description" content="HOME DESC">
<meta property="og:url" content="https://www.orbitalsimulatorhub.com/">
<meta name="twitter:title" content="HOME TITLE">
<meta name="twitter:description" content="HOME DESC">
<link rel="canonical" href="https://www.orbitalsimulatorhub.com/">
<link rel="alternate" hreflang="en" href="https://www.orbitalsimulatorhub.com/">
<script type="application/ld+json">{"@type":"WebSite"}</script>
</head><body><div id="seo-static"><h1>HOME</h1></div>
<div id="root"></div></body></html>`;

describe("route meta", () => {
  it("uses the writer's aerospace and GPS titles instead of the bundle titles", () => {
    const aerospace = getRouteMeta("/learn/aerospace/");
    expect(aerospace?.title).toBe("Aerospace Reference: Newton, Orbit Formulas & NASA Data");
    expect(aerospace?.h1).toContain("Newton's Laws");
    expect(canonicalUrl("/learn/aerospace")).toBe("https://www.orbitalsimulatorhub.com/learn/aerospace/");
    const gps = getRouteMeta("/learn/how-gps-works");
    expect(gps?.title).toBe("GPS Satellites Explained: Orbit, Number and How They Work");
    expect(gps?.description).toContain("3.87 km/s");
  });

  it("gives dark matter its own title and does not fall back to the homepage", () => {
    const page = getRouteMeta("/research/dark-matter");
    expect(page?.title).toBe("Neutralino Hypothesis — Dark Matter Note");
    expect(page?.title).not.toMatch(/Orbital Simulator — Free 3D Orbit Sandbox/);
    expect(page?.description.length).toBeGreaterThan(40);
  });

  it("drops the crawled 404 blog URLs from the content set", () => {
    const paths = new Set(contentPaths());
    for (const dead of DEAD_SITEMAP_PATHS) expect(paths.has(dead)).toBe(false);
    expect(paths.has("/learn/quantum-physics-nasa")).toBe(true);
    expect(paths.has("/research/dark-matter")).toBe(true);
  });

  it("rewrites a copied homepage head onto one route", () => {
    const meta = getRouteMeta("/learn/quantum-physics-nasa");
    expect(meta).not.toBeNull();
    const html = applyRouteHead(shell, meta!);
    expect(html).toContain(`<title>${meta!.title}</title>`);
    expect(html).toContain(`href="${canonicalUrl("/learn/quantum-physics-nasa")}"`);
    expect(html).not.toContain("HOME TITLE");
    expect(html).not.toContain('{"@type":"WebSite"}');
    expect(html).toContain("BreadcrumbList");
  });
});
