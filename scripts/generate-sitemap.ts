import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { DEAD_SITEMAP_PATH_SET } from "../client/src/seo/deadUrls";
import { normalizePath } from "../client/src/seo/routeMeta";

const root = path.resolve(import.meta.dirname, "..");
const proposed = readFileSync(path.join(root, "client/src/seo/proposed-sitemap.txt"), "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const previous = readFileSync(path.join(root, "client/public/sitemap.xml"), "utf8");
const lastmod = new Map<string, string>();
for (const match of previous.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) {
  const url = new URL(match[1]);
  lastmod.set(normalizePath(url.pathname), match[2]);
}

const urls: string[] = [];
for (const raw of proposed) {
  const url = new URL(raw);
  const route = normalizePath(url.pathname);
  if (DEAD_SITEMAP_PATH_SET.has(route)) continue;
  const loc = route === "/" ? "https://www.orbitalsimulatorhub.com/" : `https://www.orbitalsimulatorhub.com${route}/`;
  const modified = lastmod.get(route) ?? "2026-11-21";
  const priority = route === "/" ? "1.0" : route.startsWith("/simulator") ? "0.9" : "0.7";
  urls.push(`  <url><loc>${loc}</loc><lastmod>${modified}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
writeFileSync(path.join(root, "client/public/sitemap.xml"), xml);
console.log(`sitemap: ${urls.length} urls, dead paths excluded`);
