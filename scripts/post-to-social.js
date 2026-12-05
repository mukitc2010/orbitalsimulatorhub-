#!/usr/bin/env node
/**
 * Publish one validated article to the owner's personal LinkedIn profile.
 *
 * Required:
 *   LINKEDIN_ACCESS_TOKEN   member token with w_member_social
 *   LINKEDIN_MEMBER_URN     urn:li:person:<id>
 *   BLOG_SLUG               article to post
 *
 * Optional:
 *   node scripts/post-to-social.js --dry-run
 *   Prints the Posts API body and does not call LinkedIn.
 *   If LINKEDIN_MEMBER_URN is unset and this is not a dry run, the script
 *   calls GET https://api.linkedin.com/v2/userinfo. That works only when the
 *   token also has the openid and profile scopes.
 */

import { config } from "dotenv";
config({ path: ".env" });

import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG_FILE = path.join(__dirname, "../client/src/data/canonicalPosts.json");

export const HASHTAGS = "#SpaceScience #OrbitalMechanics #AerospaceEngineering #STEM #SpaceTechnology";
const SITE_URL = "https://www.orbitalsimulatorhub.com";

export function getPost(slug) {
  const news = JSON.parse(readFileSync(path.join(__dirname, "../client/src/data/spaceNews.json"), "utf8").replace(/^\uFEFF/, ""));
  const daily = news.find((post) => post.slug === slug);
  if (daily) return daily;
  const posts = JSON.parse(readFileSync(BLOG_FILE, "utf8"));
  return posts.find((post) => post.slug === slug) || null;
}

export function buildPostText(post, url) {
  return `${post.title}\n\n${post.excerpt}\n\nRead the evidence-based article: ${url}\n\n${HASHTAGS}`;
}

export function buildLinkedInBody(author, commentary) {
  return {
    author,
    commentary,
    visibility: "PUBLIC",
    lifecycleState: "PUBLISHED",
    distribution: {
      feedDistribution: "MAIN_FEED",
      targetEntities: [],
      thirdPartyDistributionChannels: [],
    },
    isReshareDisabledByAuthor: false,
  };
}

export async function resolveMemberUrn({ token, memberUrn, fetchImpl = fetch, dryRun = false }) {
  if (!token) {
    throw new Error("LINKEDIN_ACCESS_TOKEN is required");
  }
  if (memberUrn) {
    if (!memberUrn.startsWith("urn:li:person:")) {
      throw new Error("LINKEDIN_MEMBER_URN must start with urn:li:person:");
    }
    return memberUrn;
  }
  if (dryRun) {
    throw new Error("LINKEDIN_MEMBER_URN is required for --dry-run. Dry run does not call the LinkedIn API.");
  }
  console.log("[post-to-social] LINKEDIN_MEMBER_URN is unset. Calling /v2/userinfo. This only works if the token also has the openid profile scopes.");
  const response = await fetchImpl("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error(`Could not read LinkedIn /v2/userinfo (${response.status}). Set LINKEDIN_MEMBER_URN, or add the openid profile scopes and try again.`);
  }
  const body = await response.json();
  if (!body.sub) {
    throw new Error("LinkedIn /v2/userinfo did not include sub. Set LINKEDIN_MEMBER_URN.");
  }
  return `urn:li:person:${body.sub}`;
}

export async function publishPost({ post, url, token, memberUrn, dryRun = false, fetchImpl = fetch, apiVersion = "202606" }) {
  const author = await resolveMemberUrn({ token, memberUrn, fetchImpl, dryRun });
  const commentary = buildPostText(post, url);
  const body = buildLinkedInBody(author, commentary);
  if (dryRun) {
    console.log("[post-to-social] Dry run. Not calling the Posts API.");
    console.log(JSON.stringify(body, null, 2));
    return { dryRun: true, body };
  }
  const postRes = await fetchImpl("https://api.linkedin.com/rest/posts", {
    method: "POST",
    signal: AbortSignal.timeout(30_000),
    headers: {
      "Content-Type": "application/json",
      "LinkedIn-Version": apiVersion,
      "X-Restli-Protocol-Version": "2.0.0",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  if (!postRes.ok) {
    throw new Error(`LinkedIn post failed: ${postRes.status}`);
  }
  console.log("[post-to-social] Posted to LinkedIn profile:", postRes.headers?.get?.("x-restli-id") || "success");
  return { dryRun: false, body };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const slug = process.env.BLOG_SLUG;
  if (!slug) throw new Error("BLOG_SLUG is required to publish an exact validated article");
  const post = getPost(slug);
  if (!post) throw new Error(`Blog post not found: ${slug}`);
  const url = `${SITE_URL}/blog/${post.slug}`;
  console.log("[post-to-social] Publishing:", post.title);
  console.log("[post-to-social] URL:", url);
  await publishPost({
    post,
    url,
    token: process.env.LINKEDIN_ACCESS_TOKEN,
    memberUrn: process.env.LINKEDIN_MEMBER_URN,
    dryRun,
    apiVersion: process.env.LINKEDIN_API_VERSION || "202606",
  });
}

const invokedDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  main().catch((error) => {
    console.error(`[post-to-social] ${error.message}`);
    process.exit(1);
  });
}
