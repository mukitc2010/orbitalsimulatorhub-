export interface CanonicalPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  tags: string[];
  seoKeywords?: string;
  imageUrl?: string;
}

export interface AffiliateStrip {
  content: string;
  removed: string[];
  disclosureAdded: boolean;
}

export const AFFILIATE_DISCLOSURE =
  "**Affiliate disclosure:** Some links are affiliate links. If you buy through them, Orbital Simulator Hub may earn a commission at no extra cost to you.";

const DATE_SUFFIX = /-\d{8}$/;

export function topicKey(slug: string): string {
  return slug.replace(DATE_SUFFIX, "");
}

export function topicAlreadyExists(existingSlugs: string[], candidateSlug: string): boolean {
  const key = topicKey(candidateSlug);
  return existingSlugs.some((slug) => topicKey(slug) === key);
}

export function isAffiliateUrl(raw: string): boolean {
  const core = raw.replace(/[),.;:]+$/, "");
  let url: URL;
  try {
    url = new URL(core);
  } catch {
    return false;
  }
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (host === "amzn.to" || host.endsWith(".amzn.to")) return true;
  if (host === "amazon.com" || host.endsWith(".amazon.com") || /(^|\.)amazon\.(com|[a-z.]+)$/.test(host)) return true;
  if (host.includes("clickbank")) return true;
  if (host === "shareasale.com" || host.endsWith(".shareasale.com")) return true;
  return false;
}

function withoutRef(raw: string): string {
  try {
    const url = new URL(raw);
    if (!url.searchParams.has("ref")) return raw;
    url.searchParams.delete("ref");
    const text = url.toString();
    return text.endsWith("?") ? text.slice(0, -1) : text;
  } catch {
    return raw;
  }
}

export function stripAffiliateMarkup(content: string): AffiliateStrip {
  const removed: string[] = [];
  let text = content.replace(
    /\n*\*\*Recommended Reading & Products\*\*[\s\S]*?verified Amazon products\.\s*/g,
    "\n\n",
  );
  text = text.replace(/\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g, (full, label: string, url: string) => {
    if (isAffiliateUrl(url)) {
      removed.push(url);
      return label;
    }
    const next = withoutRef(url);
    return next === url ? full : `[${label}](${next})`;
  });
  text = text.replace(/https?:\/\/[^\s)<]+/g, (url: string) => {
    const trail = url.match(/[.,;:]+$/)?.[0] ?? "";
    const core = trail ? url.slice(0, -trail.length) : url;
    if (isAffiliateUrl(core)) {
      removed.push(core);
      return "";
    }
    return withoutRef(core) + trail;
  });
  text = text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  const stillAffiliate = /amazon\.com|amzn\.to|clickbank|shareasale|[?&]ref=/i.test(text);
  if (stillAffiliate && !text.includes("Affiliate disclosure")) {
    return { content: `${text.trimEnd()}\n\n${AFFILIATE_DISCLOSURE}\n`, removed, disclosureAdded: true };
  }
  return { content: text, removed, disclosureAdded: false };
}

export function chooseCanonical<T extends { slug: string; date: string; content: string }>(posts: T[]): T {
  return [...posts].sort((a, b) => {
    const byLength = b.content.length - a.content.length;
    if (byLength !== 0) return byLength;
    const byDate = a.date.localeCompare(b.date);
    if (byDate !== 0) return byDate;
    const aDated = DATE_SUFFIX.test(a.slug) ? 1 : 0;
    const bDated = DATE_SUFFIX.test(b.slug) ? 1 : 0;
    if (aDated !== bDated) return aDated - bDated;
    return a.slug.localeCompare(b.slug);
  })[0];
}

export function dedupePosts<T extends CanonicalPost>(posts: T[]): {
  canonical: T[];
  redirects: Array<{ from: string; to: string }>;
} {
  const groups = new Map<string, T[]>();
  for (const post of posts) {
    const key = topicKey(post.slug);
    const list = groups.get(key) ?? [];
    list.push(post);
    groups.set(key, list);
  }

  const canonical: T[] = [];
  const redirects: Array<{ from: string; to: string }> = [];
  for (const group of groups.values()) {
    const best = chooseCanonical(group);
    const stripped = stripAffiliateMarkup(best.content);
    canonical.push({ ...best, content: stripped.content });
    const seen = new Set<string>([best.slug]);
    for (const post of group) {
      if (seen.has(post.slug)) continue;
      seen.add(post.slug);
      redirects.push({ from: post.slug, to: best.slug });
    }
  }

  canonical.sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  redirects.sort((a, b) => a.from.localeCompare(b.from));
  return { canonical, redirects };
}

export interface PostBodyRow {
  slug: string;
  content: string;
}

export function planAffiliateMigration(rows: PostBodyRow[]): {
  changes: Array<{ slug: string; before: string; after: string; removed: string[]; disclosureAdded: boolean }>;
  sql: string;
} {
  const changes = [];
  const statements: string[] = [];
  for (const row of rows) {
    const result = stripAffiliateMarkup(row.content);
    if (result.content === (row.content.endsWith("\n") ? row.content : `${row.content}\n`) && result.removed.length === 0 && !result.disclosureAdded) {
      continue;
    }
    if (result.content.trim() === row.content.trim() && result.removed.length === 0) continue;
    changes.push({ slug: row.slug, before: row.content, after: result.content, removed: result.removed, disclosureAdded: result.disclosureAdded });
    const body = result.content.replaceAll("$affiliate$", "$affiliate-literal$");
    statements.push(`UPDATE blog_posts SET content = $affiliate$${body}$affiliate$, updated_at = NOW() WHERE slug = '${row.slug.replace(/'/g, "''")}';`);
  }
  const sql = [
    "-- Review before running. Do not run this against production.",
    "-- Generated from a local fixture. There is no sandbox database in this repo.",
    ...statements,
    "",
  ].join("\n");
  return { changes, sql };
}
