import { describe, expect, it } from "vitest";
import { ageGateMessage, classifyBirthYear } from "./ageGate";

const now = new Date(2026, 11, 5);

describe("birth-year age gate", () => {
  it("blocks anyone who might still be under 13", () => {
    expect(classifyBirthYear(2013, now)).toBe("child");
    expect(classifyBirthYear(2014, now)).toBe("child");
    expect(classifyBirthYear(2026, now)).toBe("child");
  });

  it("treats 13–17 as teens with a private default", () => {
    expect(classifyBirthYear(2012, now)).toBe("teen");
    expect(classifyBirthYear(2008, now)).toBe("teen");
    expect(ageGateMessage("teen")).toMatch(/private/i);
  });

  it("treats a proven 18 or older as an adult", () => {
    expect(classifyBirthYear(2007, now)).toBe("adult");
    expect(classifyBirthYear(1990, now)).toBe("adult");
    expect(ageGateMessage("child")).toMatch(/under 13/i);
  });

  it("rejects years that are not a birth year", () => {
    expect(classifyBirthYear(1899, now)).toBe("invalid");
    expect(classifyBirthYear(2027, now)).toBe("invalid");
    expect(classifyBirthYear(2000.5, now)).toBe("invalid");
  });
});
