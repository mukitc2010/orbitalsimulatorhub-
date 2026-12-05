// @vitest-environment jsdom
import { expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Router } from "wouter";
import { useNormalizedLocation } from "../lib/normalizedLocation";
import { NotFound } from "./NotFound";

it("marks an unmatched route noindex and drops its self-canonical", () => {
  document.head.innerHTML = '<meta name="robots" content="index, follow"><link rel="canonical" href="https://www.orbitalsimulatorhub.com/this-does-not-exist">';
  render(
    <Router hook={useNormalizedLocation}>
      <NotFound />
    </Router>,
  );
  expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
});
