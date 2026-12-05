import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "../dist");
const samples = ["/learn/quantum-physics-nasa", "/research/dark-matter", "/learn/aerospace", "/learn/how-gps-works"];
const home = readFileSync(path.join(dist, "index.html"), "utf8");
const homeTitle = home.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
const homeCanonical = home.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
let failed = 0;

function textOf(html, tag) {
  return html.match(new RegExp(`<${tag}[^>]*>([^<]*)`))?.[1]?.trim() ?? "";
}

for (const route of samples) {
  const file = path.join(dist, route, "index.html");
  if (!existsSync(file)) {
    console.error(`MISSING ${route}`);
    failed += 1;
    continue;
  }
  const html = readFileSync(file, "utf8");
  const title = textOf(html, "title");
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  const h1 = textOf(html, "h1");
  const staticBlock = html.split('id="seo-static"')[1]?.split("<!-- /seo-static -->")[0] ?? "";
  const words = staticBlock.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const problems = [];
  if (!title || title === homeTitle) problems.push(`title still homepage (${title})`);
  if (!description || description.length < 40) problems.push("description missing");
  if (canonical === homeCanonical || !canonical.endsWith(`${route}/`)) problems.push(`canonical ${canonical}`);
  if (!h1 || h1 === textOf(home, "h1")) problems.push(`h1 still homepage (${h1})`);
  if (words.length < 180) problems.push(`body too short (${words.length})`);
  if (problems.length) {
    failed += 1;
    console.error(`FAIL ${route}: ${problems.join("; ")}`);
  } else {
    console.log(`OK ${route}`);
    console.log(`  title: ${title}`);
    console.log(`  h1: ${h1}`);
    console.log(`  canonical: ${canonical}`);
  }
}

if (failed) process.exit(1);
console.log("prerender verification passed");
