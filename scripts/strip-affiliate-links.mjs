#!/usr/bin/env node
/**
 * Strip affiliate URLs from blog body rows.
 *
 * The live posts for this site are in client/src/data, not in a database
 * this workspace can reach. This script is the database migration for a
 * blog_posts table (slug, content) once you have a copy of the rows.
 *
 *   node scripts/strip-affiliate-links.mjs --fixture scripts/fixtures/affiliate-posts.json
 *   node scripts/strip-affiliate-links.mjs --fixture scripts/fixtures/affiliate-posts.json --sql-out /tmp/strip.sql
 *
 * --dry-run is the default. It prints a diff report and does not write the fixture.
 * --apply rewrites the fixture file only. It never opens a database connection.
 * Passing DATABASE_URL, --database, or a postgres URL is refused.
 *
 * Do not run the generated SQL against production. There is no sandbox database yet.
 */
import fs from "fs";
import { planAffiliateMigration } from "../client/src/lib/blogCanonical.ts";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const dryRun = !apply || args.includes("--dry-run");

function argValue(name) {
  const index = args.indexOf(name);
  return index === -1 ? "" : args[index + 1] || "";
}

const fixturePath = argValue("--fixture");
const sqlOut = argValue("--sql-out");
const joined = args.join(" ");
if (process.env.DATABASE_URL || process.env.SUPABASE_DB_URL || /postgres(ql)?:\/\//i.test(joined) || args.includes("--database")) {
  console.error("Refusing to connect. This script does not run against a real or production database.");
  process.exit(1);
}

if (!fixturePath) {
  console.error("Usage: node scripts/strip-affiliate-links.mjs --fixture <rows.json> [--sql-out report.sql] [--apply]");
  console.error("Default is --dry-run. --apply rewrites only the fixture file.");
  process.exit(1);
}

const rows = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
if (!Array.isArray(rows)) {
  console.error("Fixture must be a JSON array of { slug, content }.");
  process.exit(1);
}

const { changes, sql } = planAffiliateMigration(rows);
console.log(`Posts in fixture: ${rows.length}`);
console.log(`Posts that would change: ${changes.length}`);
console.log(`Disclosures added: ${changes.filter((row) => row.disclosureAdded).length}`);
for (const change of changes) {
  console.log(`\n--- ${change.slug}`);
  console.log(`removed ${change.removed.length} affiliate url(s)${change.disclosureAdded ? "; disclosure added" : ""}`);
  const beforeLines = change.before.split("\n");
  const afterLines = change.after.split("\n");
  console.log(`content lines ${beforeLines.length} -> ${afterLines.length}`);
}

if (sqlOut) {
  fs.writeFileSync(sqlOut, sql);
  console.log(`\nWrote SQL diff to ${sqlOut}. Review it. Do not run it on production.`);
}

if (!dryRun) {
  const next = rows.map((row) => {
    const change = changes.find((item) => item.slug === row.slug);
    return change ? { ...row, content: change.after } : row;
  });
  fs.writeFileSync(fixturePath, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`\nRewrote fixture ${fixturePath}. No database was contacted.`);
} else {
  console.log("\nDry run only. No fixture write and no database connection.");
}
