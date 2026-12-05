import { expect, it } from "vitest";
import { BLOG_POSTS, loadPostBody } from "./blogPosts";

it("keeps article bodies out of the blog index", () => {
  const indexed = BLOG_POSTS.filter((post) => !post.slug.startsWith("space-news-"));
  expect(indexed.length).toBeGreaterThan(100);
  expect(indexed.every((post) => post.content === "")).toBe(true);
});

it("loads one post body without the other articles", async () => {
  const body = await loadPostBody("what-is-geostationary-orbit-explained");
  expect(body.length).toBeGreaterThan(200);
  expect(body).not.toContain("amazon.com");
});
