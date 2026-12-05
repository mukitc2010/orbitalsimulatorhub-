import { expect, test } from "@playwright/test";
import { getSEOConfig } from "../client/src/data/seo-config";

const routes = [
  "/",
  "/simulator",
  "/labs",
  "/daily",
  "/community",
  "/blog/what-is-geostationary-orbit-explained",
];

for (const path of routes) {
  test(`${path} has the full stylesheet and the page title`, async ({ page }) => {
    await page.goto(path);
    await expect.poll(() => page.locator("header.site-header").evaluate((element) => getComputedStyle(element).position)).toBe("sticky");
    const seo = getSEOConfig(path);
    expect(seo).toBeTruthy();
    await expect.poll(() => page.title()).toBe(seo?.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", seo?.description ?? "");
  });
}

test("home sections below the hero exist without a click", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("3D Simulator")).toBeAttached({ timeout: 3000 });
});

test("simulator controls mount without a click, and the 3D view waits for its button", async ({ page }) => {
  await page.goto("/simulator");
  await expect(page.getByText("Add satellite to simulation")).toBeAttached({ timeout: 3000 });
  await expect(page.getByRole("button", { name: "Start 3D view" })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
});
