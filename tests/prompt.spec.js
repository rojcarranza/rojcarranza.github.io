// From the prompt's line under "Done when" in VISION.md, and the check of piece 5.
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

const type = async (page, word) => {
  await page.getByLabel("Type a command").fill(word);
  await page.keyboard.press("Enter");
};

// The menu shows each section as number:name.
const sectionNames = async (page) =>
  (await page.getByRole("navigation").getByRole("link").allTextContents()).map((text) => text.split(":")[1]);

test("help lists every section in the menu, and clear", async ({ page }) => {
  await type(page, "help");
  const names = await sectionNames(page);
  expect(names).toContain("experience");
  await expect(page.getByRole("log")).toContainText(`Commands: ${names.join(", ")}, clear`);
});

test("a section's name leads there, also a second time and in capitals", async ({ page }) => {
  for (const name of await sectionNames(page)) {
    for (const word of [name, name.toUpperCase()]) {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await type(page, word);
      await expect(page.locator("section:target")).toHaveAttribute("id", name);
      await expect(page.locator(`#${name} .cmd`).first()).toBeInViewport();
    }
  }
});

test("any other word gets a hint, and is shown as plain text", async ({ page }) => {
  await type(page, "<b>projects</b>");
  await expect(page.getByRole("log")).toContainText("<b>projects</b>: command not found. Type help.");
});

test("clear empties the answers", async ({ page }) => {
  await type(page, "help");
  await expect(page.getByRole("log")).toContainText("Commands");
  await type(page, "clear");
  await expect(page.getByRole("log")).toBeEmpty();
});

test("the prompt stays in view after many answers", async ({ page }) => {
  for (let count = 0; count < 15; count += 1) await type(page, "help");
  await expect(page.getByLabel("Type a command")).toBeInViewport({ ratio: 1 });
});
