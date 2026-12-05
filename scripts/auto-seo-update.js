#!/usr/bin/env node
/**
 * SEO maintenance entry point.
 * Sitemap lastmod values stay on the dates written by scripts/generate-sitemap.cjs
 * (post dates for articles, generation day for static pages). This script does not
 * rewrite every lastmod to today.
 */

import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const sitemapPath = join(projectRoot, "client", "public", "sitemap.xml");

function updateSitemapLastmod() {
  const content = readFileSync(sitemapPath, "utf8");
  const dates = content.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || [];
  console.log(`[auto-seo] Left ${dates.length} sitemap lastmod values unchanged.`);
  return false;
}

function main() {
  console.log(`[auto-seo] Running at ${new Date().toISOString()}`);
  updateSitemapLastmod();
}

main();
