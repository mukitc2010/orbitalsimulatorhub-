// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Route, Router, Switch } from "wouter";
import { SEOHead } from "../components/SEOHead";
import { getSEOConfig } from "../data/seo-config";
import { useNormalizedLocation } from "./normalizedLocation";

afterEach(() => {
  cleanup();
  window.history.pushState({}, "", "/");
});

function Probe() {
  return (
    <Router hook={useNormalizedLocation}>
      <SEOHead />
      <Switch>
        <Route path="/blog">blog-index</Route>
        <Route path="/astronauts/:slug">{(params) => <p>astro:{params.slug}</p>}</Route>
        <Route path="/planets/:slug">{(params) => <p>planet:{params.slug}</p>}</Route>
        <Route path="/missions/:slug">{(params) => <p>mission:{params.slug}</p>}</Route>
        <Route>missing</Route>
      </Switch>
    </Router>
  );
}

it("matches sitemap routes with and without a trailing slash", async () => {
  window.history.pushState({}, "", "/astronauts/neil-armstrong/");
  render(<Probe />);
  expect(screen.getByText("astro:neil-armstrong")).toBeInTheDocument();
  expect(screen.queryByText("missing")).not.toBeInTheDocument();
  expect(document.body.textContent).not.toContain("Page not found");
  window.dispatchEvent(new Event("pointerdown"));
  await waitFor(() => {
    expect(document.title).toBe(getSEOConfig("/astronauts/neil-armstrong")?.title);
  });
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "";
  expect(robots).not.toContain("noindex");
  expect(document.title).not.toContain("Free 3D Orbit Simulator");
});

it("resolves /blog/ to the blog index entry", async () => {
  window.history.pushState({}, "", "/blog/");
  render(<Probe />);
  expect(screen.getByText("blog-index")).toBeInTheDocument();
  window.dispatchEvent(new Event("pointerdown"));
  await waitFor(() => {
    expect(document.title).toBe(getSEOConfig("/blog")?.title);
  });
  expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
    "https://www.orbitalsimulatorhub.com/blog",
  );
});

it("keeps planet and mission slugs free of the trailing slash", () => {
  expect(getSEOConfig("/planets/mars/")?.path).toBe("/planets/mars");
  expect(getSEOConfig("/missions/apollo-11/")?.title).toBe(getSEOConfig("/missions/apollo-11")?.title);
  expect(getSEOConfig("/")).toBeTruthy();
});
