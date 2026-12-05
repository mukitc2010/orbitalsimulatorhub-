// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Router } from "wouter";
import { DailyChallenge } from "./DailyChallenge";
import { selectDailyChallenge } from "../lib/daily/select";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("turns a correct answer into a share grid that leaves the answer out", () => {
  localStorage.clear();
  const card = selectDailyChallenge(new Date());
  render(
    <Router>
      <DailyChallenge />
    </Router>,
  );
  expect(screen.getByRole("heading", { name: "Daily Space Challenge" })).toBeInTheDocument();
  if (card.choices) {
    const correct = card.choices.find((choice) => choice.id === card.correctChoiceId);
    fireEvent.click(screen.getByRole("button", { name: correct?.label }));
  } else {
    fireEvent.change(screen.getByLabelText("Your answer"), { target: { value: String(card.answer) } });
    fireEvent.click(screen.getByRole("button", { name: "Check" }));
  }
  const shared = screen.getByRole("region", { name: "Share result" });
  expect(shared).toHaveTextContent("🟩");
  expect(shared.querySelector("pre")?.textContent ?? "").not.toContain(String(card.answer));
  expect(shared.querySelector("pre")?.textContent ?? "").not.toContain(card.explanation.slice(0, 24));
});
