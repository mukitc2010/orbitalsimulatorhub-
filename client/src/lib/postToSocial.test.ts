import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import {
  HASHTAGS,
  buildLinkedInBody,
  buildPostText,
  publishPost,
  resolveMemberUrn,
} from "../../../scripts/post-to-social.js";

const post = {
  slug: "vis-viva-equation-explained",
  title: "The vis-viva equation",
  excerpt: "Speed on an orbit depends on distance from the focus.",
};
const url = "https://www.orbitalsimulatorhub.com/blog/vis-viva-equation-explained";

it("sends the person URN as the post author", async () => {
  const fetchImpl = vi.fn(async () => ({ ok: true, headers: { get: () => "urn:li:share:1" } }));
  const result = await publishPost({
    post,
    url,
    token: "token",
    memberUrn: "urn:li:person:abc123",
    fetchImpl,
  });
  expect(result.body.author).toBe("urn:li:person:abc123");
  expect(fetchImpl).toHaveBeenCalledOnce();
  const [endpoint, init] = fetchImpl.mock.calls[0];
  expect(endpoint).toBe("https://api.linkedin.com/rest/posts");
  expect(init.headers["LinkedIn-Version"]).toBe("202606");
  expect(init.headers["X-Restli-Protocol-Version"]).toBe("2.0.0");
  expect(JSON.parse(init.body).visibility).toBe("PUBLIC");
  expect(JSON.parse(init.body).lifecycleState).toBe("PUBLISHED");
  expect(JSON.parse(init.body).distribution.feedDistribution).toBe("MAIN_FEED");
});

it("keeps the title, excerpt, URL, and hashtag layout", () => {
  expect(buildPostText(post, url)).toBe(
    `${post.title}\n\n${post.excerpt}\n\nRead the evidence-based article: ${url}\n\n${HASHTAGS}`,
  );
  const body = buildLinkedInBody("urn:li:person:abc123", buildPostText(post, url));
  expect(body.commentary).toContain(post.title);
  expect(body.commentary).toContain(post.excerpt);
  expect(body.commentary).toContain(url);
  expect(body.commentary.endsWith(HASHTAGS)).toBe(true);
});

it("fails clearly when the token or person URN is missing or invalid", async () => {
  await expect(resolveMemberUrn({ token: "", memberUrn: "urn:li:person:abc" })).rejects.toThrow(
    "LINKEDIN_ACCESS_TOKEN is required",
  );
  await expect(resolveMemberUrn({ token: "token", memberUrn: "" , dryRun: true })).rejects.toThrow(
    "LINKEDIN_MEMBER_URN is required for --dry-run",
  );
  await expect(resolveMemberUrn({ token: "token", memberUrn: "urn:li:organization:99" })).rejects.toThrow(
    "LINKEDIN_MEMBER_URN must start with urn:li:person:",
  );
});

it("builds a person URN from userinfo when the member URN is unset", async () => {
  const fetchImpl = vi.fn(async () => ({ ok: true, json: async () => ({ sub: "member42" }) }));
  const urn = await resolveMemberUrn({ token: "token", memberUrn: "", fetchImpl });
  expect(urn).toBe("urn:li:person:member42");
  expect(fetchImpl.mock.calls[0][0]).toBe("https://api.linkedin.com/v2/userinfo");
});

it("prints a dry-run payload without calling LinkedIn", async () => {
  const fetchImpl = vi.fn();
  const result = await publishPost({
    post,
    url,
    token: "token",
    memberUrn: "urn:li:person:abc123",
    dryRun: true,
    fetchImpl,
  });
  expect(result.dryRun).toBe(true);
  expect(result.body.author).toBe("urn:li:person:abc123");
  expect(fetchImpl).not.toHaveBeenCalled();
});

it("does not mention an organization URN", () => {
  const source = readFileSync(new URL("../../../scripts/post-to-social.js", import.meta.url), "utf8");
  expect(source).not.toContain("LINKEDIN_ORGANIZATION_URN");
  expect(source).not.toContain("urn:li:organization");
});
