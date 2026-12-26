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

test("each picture loads, in a smaller file on a phone", async ({ page }) => {
  for (const [width, files] of [
    [390, ["portrait.png", "hackathon-640.webp", "room-640.webp"]],
    [1440, ["portrait.png", "hackathon-800.webp", "room-800.webp"]],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const loaded = [];
    for (const picture of await page.locator("img").all()) {
      await picture.scrollIntoViewIfNeeded();
      // A missing or broken file keeps a width of 0. Firefox rejects decode() before a lazy picture starts to load.
      await expect.poll(() => picture.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      loaded.push(await picture.evaluate((img) => img.currentSrc.split("/").pop()));
    }
    expect(loaded, `${width} pixels wide`).toEqual(files);
  }
});

test.describe("with scripts off", () => {
  test.use({ javaScriptEnabled: false });

  test("the whole CV still shows, and each menu link leads to its section", async ({ page }) => {
    await page.goto("/");
    for (const [name, words] of [
      ["whoami", "Senior Software Engineer"],
      ["experience", "Zeenoh"],
      ["skills", "Spring Boot"],
      ["education", "Bachelor of Science"],
      ["pictures", "The 2023 hackathon finals"],
      ["contact", "Message me on LinkedIn"],
    ]) {
      await page.getByRole("navigation").getByRole("link", { name }).click();
      const section = page.locator("section:target");
      await expect(section).toContainText(words);
      await expect(section).toBeInViewport();
    }
  });
});

test("the contact part leads to Roj's own LinkedIn and GitHub accounts", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "Message me on LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/rojcarranza/",
  );
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/rojcarranza",
  );
});

test("the page holds no phone number and no email address", async ({ page }) => {
  await page.goto("/");
  const source = await page.content();
  expect(source).not.toMatch(/tel:|mailto:/i);
  expect(source).not.toMatch(/[\w.+-]+@[\w-]+\.\w/);
  expect(source).not.toMatch(/\d(?:[ ().-]*\d){8,}/);
});
