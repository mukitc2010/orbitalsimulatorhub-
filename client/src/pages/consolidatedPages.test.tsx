// @vitest-environment jsdom
import type { ReactNode } from "react";
import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Router } from "wouter";
import staticLocationHook from "wouter/static-location";
import { Astrophysics } from "./Astrophysics";
import { QuantumPhysics } from "./QuantumPhysics";
import { NASAForKids } from "./NASAForKids";

function renderAt(node: ReactNode) {
  return render(<Router hook={staticLocationHook("/")}>{node}</Router>);
}

it("keeps galaxy and distance material on the astrophysics page", () => {
  renderAt(<Astrophysics />);
  expect(screen.getByRole("heading", { name: /Galaxies/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Parsec/ })).toBeInTheDocument();
  expect(screen.getByText(/L ∝ M\^3\.5/)).toBeInTheDocument();
});

it("keeps NASA clock and sensor material on the quantum page", () => {
  renderAt(<QuantumPhysics />);
  expect(screen.getByRole("heading", { name: /Deep Space Atomic Clock/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Cold Atom Lab|Atom interferometry/ })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /Quantum Physics in NASA/ })).not.toBeInTheDocument();
});

it("folds astronomy and the student path into the kids page", () => {
  renderAt(<NASAForKids />);
  expect(screen.getByRole("heading", { name: /What is astronomy/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /For students/ })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Orbital mechanics/ })).toHaveAttribute("href", "/learn/orbital-mechanics");
  expect(screen.queryByRole("link", { name: /Astronomy for Kids/ })).not.toBeInTheDocument();
});
