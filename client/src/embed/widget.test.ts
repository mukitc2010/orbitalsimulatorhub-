// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup } from "@testing-library/react";
import { boot, mountWidget, optionsFromDataset, resolveOptions } from "./widget";

afterEach(() => cleanup());

describe("orbit widget", () => {
  it("mounts a canvas, readouts, and the Orbit Bench link inside a shadow root", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const handle = mountWidget(host, { a: "6786.137", e: "0", i: "51.6", theme: "light" });
    const shadow = host.shadowRoot;
    expect(shadow?.querySelector("canvas")).toBeTruthy();
    expect(shadow?.textContent).toMatch(/Period/);
    expect(shadow?.textContent).toMatch(/km\/s/);
    expect(shadow?.textContent).toMatch(/Perigee/);
    const link = shadow?.querySelector("a");
    expect(link?.textContent).toBe("Powered by Orbit Bench");
    expect(link?.getAttribute("href")).toBe("https://orbitalsimulatorhub.com");
    expect(link?.getAttribute("rel")).toContain("noopener");
    expect(link?.getAttribute("target")).toBe("_blank");
    handle.destroy();
    expect(shadow?.querySelector("canvas")).toBeNull();
    host.remove();
  });

  it("reads data attributes and clamps them the same way as the URL parser", () => {
    const el = document.createElement("div");
    el.dataset.a = "10";
    el.dataset.e = "2";
    el.dataset.i = "200";
    el.dataset.orbit = "LEO";
    const options = optionsFromDataset(el.dataset);
    const parsed = resolveOptions(options);
    expect(parsed.elements.e).toBeCloseTo(0.999);
    expect(parsed.elements.iDeg).toBe(180);
    expect(parsed.elements.aKm).toBeGreaterThan(6500);
  });

  it("boots from a script tag into its target", () => {
    const host = document.createElement("div");
    host.id = "slot";
    const script = document.createElement("script");
    script.dataset.target = "#slot";
    script.dataset.a = "26560";
    script.dataset.e = "0.01";
    script.dataset.i = "55";
    document.body.append(host, script);
    boot(script);
    expect(host.shadowRoot?.querySelector("canvas")).toBeTruthy();
    expect(host.shadowRoot?.textContent).toMatch(/55|Speed/);
    host.remove();
    script.remove();
  });
});
