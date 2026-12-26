// Each check comes from a line under "Done when", "Principles" or "Never" in VISION.md.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the page is in English and says so", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("axe finds no accessibility fault, on a phone or a computer", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations, `${width} pixels wide`).toEqual([]);
  }
});

test("the page never scrolls sideways from 320 to 1,920 pixels wide", async ({ page }) => {
  await page.goto("/");
  // 1000 and 1001 are the two sides of the point where the layout changes.
  for (const width of [320, 390, 768, 1000, 1001, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const content = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(content, `${width} pixels wide`).toBeLessThanOrEqual(width);
  }
});

test("a visit asks no other site for anything, and every file is found", async ({ page, baseURL }) => {
  const outside = [];
  const missing = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(baseURL)) outside.push(request.url());
  });
  page.on("response", (response) => {
    if (!response.ok()) missing.push(response.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(outside).toEqual([]);
  expect(missing).toEqual([]);
});

test.describe("with scripts off", () => {
  test.use({ javaScriptEnabled: false });

  test("the name still shows", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Roj Carranza");
  });
});
