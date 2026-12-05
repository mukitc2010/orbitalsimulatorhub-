import { describe, expect, it } from "vitest";
import { normalizePath } from "./normalizePath";

describe("normalizePath", () => {
  it("keeps the root path", () => {
    expect(normalizePath("/")).toBe("/");
    expect(normalizePath("")).toBe("/");
  });

  it("strips one or more trailing slashes", () => {
    expect(normalizePath("/blog/")).toBe("/blog");
    expect(normalizePath("/astronauts/neil-armstrong/")).toBe("/astronauts/neil-armstrong");
    expect(normalizePath("/planets/mars//")).toBe("/planets/mars");
    expect(normalizePath(`/missions/apollo-11/${"/".repeat(40)}`)).toBe("/missions/apollo-11");
    expect(normalizePath("/missions/apollo-11/")).toBe("/missions/apollo-11");
  });

  it("drops a query and hash before comparing", () => {
    expect(normalizePath("/blog/?page=2")).toBe("/blog");
    expect(normalizePath("/planets/mars/#gravity")).toBe("/planets/mars");
  });
});
