import { expect, it } from "vitest";
import {
  chooseCanonical,
  dedupePosts,
  isAffiliateUrl,
  planAffiliateMigration,
  stripAffiliateMarkup,
  topicAlreadyExists,
  topicKey,
} from "./blogCanonical";

const boilerplate = (title: string) => `**Introduction**

${title} is a fascinating topic in space science.

**Recommended Reading & Products**

- [Orbital Mechanics for Engineering Students](https://www.amazon.com/dp/0080977472?tag=hubdepot-20)

Explore more in our [Space Shop](/space-shop) — NASA t-shirts, LEGO sets, and verified Amazon products.
`;

it("treats a dated slug as the same topic as the undated slug", () => {
  expect(topicKey("j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260422")).toBe(
    "j2-perturbation-why-orbits-drift-and-how-to-correct-them",
  );
  expect(topicAlreadyExists(
    ["j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260402"],
    "j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260801",
  )).toBe(true);
  expect(topicAlreadyExists(["vis-viva-equation-explained"], "how-iss-orbits-earth")).toBe(false);
});

it("keeps the longest article and redirects the dated copies", () => {
  const short = {
    slug: "j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260422",
    title: "J2",
    excerpt: "short",
    content: boilerplate("J2"),
    category: "space-facts",
    date: "2026-04-22",
    tags: ["J2"],
  };
  const copy = { ...short, slug: "j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260801", date: "2026-08-01" };
  const best = {
    ...short,
    slug: "j2-perturbation-why-orbits-drift-and-how-to-correct-them-20260402",
    date: "2026-04-02",
    content: `# J2 perturbation\n\n${"Earth's oblateness pulls orbits off a pure Kepler ellipse. ".repeat(40)}\n\nThe zonal harmonic J2 is about 1.08263 × 10^-3.\n`,
  };
  const { canonical, redirects } = dedupePosts([short, copy, best]);
  expect(canonical).toHaveLength(1);
  expect(canonical[0].slug).toBe(best.slug);
  expect(canonical[0].content).toContain("1.08263");
  expect(canonical[0].content).not.toContain("amazon.com");
  expect(redirects.map((rule) => rule.from).sort()).toEqual([copy.slug, short.slug].sort());
  expect(redirects.every((rule) => rule.to === best.slug)).toBe(true);
});

it("prefers the earliest slug when the bodies are the same length", () => {
  const early = { slug: "topic-20260101", date: "2026-01-01", content: "same body" };
  const later = { slug: "topic-20260201", date: "2026-02-01", content: "same body" };
  expect(chooseCanonical([later, early]).slug).toBe(early.slug);
});

it("strips amazon, amzn.to, clickbank, shareasale, and ref parameters", () => {
  expect(isAffiliateUrl("https://www.amazon.com/dp/0080977472?tag=hubdepot-20")).toBe(true);
  expect(isAffiliateUrl("https://amzn.to/abc")).toBe(true);
  expect(isAffiliateUrl("https://example.clickbank.net/hop")).toBe(true);
  expect(isAffiliateUrl("https://shareasale.com/r.cfm?b=1")).toBe(true);
  expect(isAffiliateUrl("https://example.com/article?ref=partner")).toBe(false);
  expect(isAffiliateUrl("https://science.nasa.gov/orbits")).toBe(false);

  const stripped = stripAffiliateMarkup("Read [this](https://example.com/a?id=1&ref=aff) and https://amzn.to/deal.");
  expect(stripped.content).toContain("https://example.com/a?id=1");
  expect(stripped.content).not.toContain("ref=");
  expect(stripped.content).not.toContain("amzn.to");
  expect(stripped.removed).toContain("https://amzn.to/deal");
});

it("plans a dry-run SQL diff from fixture rows and adds a disclosure only when a link remains", () => {
  const { changes, sql } = planAffiliateMigration([
    { slug: "clean", content: "No shopping links here.\n" },
    { slug: "shop", content: "Buy [the book](https://www.amazon.com/dp/0080977472?tag=hubdepot-20).\n" },
    { slug: "odd", content: "Notes at https://shop.example/item?id=1&ref=partner for class.\n" },
    { slug: "mention", content: "People still type amazon.com into a browser.\n" },
  ]);
  expect(changes.map((row) => row.slug)).toEqual(["shop", "odd", "mention"]);
  expect(changes[0].after).not.toContain("amazon.com");
  expect(changes[0].disclosureAdded).toBe(false);
  expect(changes[1].after).toContain("https://shop.example/item?id=1");
  expect(changes[1].after).not.toContain("ref=");
  expect(changes[2].disclosureAdded).toBe(true);
  expect(changes[2].after).toContain("Affiliate disclosure");
  expect(sql).toContain("UPDATE blog_posts");
  expect(sql).toContain("WHERE slug = 'shop'");
  expect(sql).not.toContain("WHERE slug = 'clean'");
});
