// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Router } from "wouter";
import staticLocationHook from "wouter/static-location";
import { Community, CommunityGuidelines } from "./Community";

afterEach(cleanup);

it("renders the community home inside the site", () => {
  render(
    <Router>
      <Community />
    </Router>,
  );
  expect(screen.getByRole("heading", { name: "Community" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Guidelines" })).toHaveAttribute("href", "/community/guidelines");
  expect(screen.getByRole("link", { name: /orbital mechanics/i })).toHaveAttribute("href", "/learn/orbital-mechanics");
});

it("renders the guidelines page", () => {
  render(
    <Router hook={staticLocationHook("/community/guidelines")}>
      <CommunityGuidelines />
    </Router>,
  );
  expect(screen.getByRole("heading", { name: "Community guidelines" })).toBeInTheDocument();
  expect(screen.getByText(/including kids/i)).toBeInTheDocument();
});
