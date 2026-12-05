// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Router } from "wouter";
import { PrivacyPolicy } from "./PrivacyPolicy";

afterEach(cleanup);

it("explains COPPA and that under-13 visitors stay logged out", () => {
  render(
    <Router>
      <PrivacyPolicy />
    </Router>,
  );
  expect(screen.getByRole("heading", { name: /children and coppa/i })).toBeInTheDocument();
  expect(screen.getByText(/might still be under 13/i)).toBeInTheDocument();
  expect(screen.getByText(/ages 13–17/i)).toBeInTheDocument();
});
