// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Router } from "wouter";
import { Footer } from "./Footer";

afterEach(cleanup);

it("links Community to the on-site /community page", () => {
  render(
    <Router>
      <Footer />
    </Router>,
  );
  expect(screen.getByRole("link", { name: "Community" })).toHaveAttribute("href", "/community");
});
