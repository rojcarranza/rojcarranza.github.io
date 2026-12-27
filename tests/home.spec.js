// Each check comes from a line under "Done when", "Principles" or "Never" in VISION.md.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { cvPdf } from "../cv/build.js";

const pages = ["/", "/no/such/page"];

// axe lets large letters pass at 3 to 1. VISION.md asks 4.5 to 1 of all text.
const contrast = {
  checks: { "color-contrast": { options: { contrastRatio: { large: { expected: 4.5 } } } } },
};

test("every page is in English and says so", async ({ page }) => {
  for (const address of pages) {
    await page.goto(address);
    await expect(page.locator("html"), address).toHaveAttribute("lang", "en");
  }
});

test("axe finds no accessibility fault, on a phone or a computer", async ({ page }) => {
  for (const address of pages) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(address);
      const { violations } = await new AxeBuilder({ page }).options(contrast).analyze();
      expect(violations, `${address}, ${width} pixels wide`).toEqual([]);
    }
  }
});

test("the Tab key reaches every link and field in order, in view and outlined", async ({ page }) => {
  for (const address of pages) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(address);
      const stops = await page.locator("a:visible, input:visible").all();
      expect(stops.length, address).toBeGreaterThan(0);
      for (const stop of stops) {
        await page.keyboard.press("Tab");
        await expect(stop, `${address}, ${width} pixels wide`).toBeFocused();
        await expect(stop).toBeInViewport();
        await expect(stop).not.toHaveCSS("outline-style", "none");
      }
    }
  }
});

test("with the keyboard alone, a visitor gets from a wrong address to the CV, a section and the prompt", async ({ page }) => {
  const tabTo = async (target) => {
    for (let count = 0; count < 30; count += 1) {
      await page.keyboard.press("Tab");
      if (await target.evaluate((element) => element === document.activeElement)) return;
    }
    throw new Error(`30 presses of Tab never reached ${target}`);
  };
  await page.goto("/no/such/page");
  await tabTo(page.getByRole("link", { name: "Go to my CV" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/");
  await tabTo(page.getByRole("navigation").getByRole("link", { name: "skills" }));
  await page.keyboard.press("Enter");
  await expect(page.locator("section:target")).toHaveAttribute("id", "skills");
  await tabTo(page.getByLabel("Type a command"));
  await page.keyboard.type("help");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("log")).toContainText("Commands:");
});

test("no page scrolls sideways from 320 to 1,920 pixels wide", async ({ page }) => {
  for (const address of pages) {
    await page.goto(address);
    // 1000 and 1001 are the two sides of the point where the layout changes.
    for (const width of [320, 390, 768, 1000, 1001, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const content = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(content, `${address}, ${width} pixels wide`).toBeLessThanOrEqual(width);
    }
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

test("each picture loads", async ({ page }) => {
  await page.goto("/");
  const loaded = [];
  for (const picture of await page.locator("img").all()) {
    // A missing or broken file keeps a width of 0.
    await expect.poll(() => picture.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
    loaded.push(await picture.evaluate((img) => img.currentSrc.split("/").pop()));
  }
  expect(loaded).toEqual(["portrait.png"]);
});

test.describe("with scripts off", () => {
  test.use({ javaScriptEnabled: false });

  test("the whole CV still shows, and each menu link leads to its section", async ({ page }) => {
    await page.goto("/");
    for (const [name, words] of [
      ["whoami", "Senior Software, DevOps and AI Engineer"],
      ["experience", "Zeenoh"],
      ["skills", "Spring Boot"],
      ["education", "Bachelor of Science"],
      ["contact", "Message me on LinkedIn"],
    ]) {
      await page.getByRole("navigation").getByRole("link", { name }).click();
      const section = page.locator("section:target");
      await expect(section).toContainText(words);
      await expect(section).toBeInViewport();
    }
    await expect(page.getByLabel("Type a command")).toBeHidden();
  });
});

test("the contact part leads to Roj's own LinkedIn and GitHub accounts and email address", async ({ page }) => {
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
  await expect(contact.getByRole("link", { name: "rojjamescarranza@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:rojjamescarranza@gmail.com",
  );
});

// From "A certificate leads to its public record" under "Principles".
test("each certificate with a public record leads to its own record", async ({ page }) => {
  await page.goto("/");
  for (const [name, record] of [
    ["Claude Certified Associate – Foundations", "https://www.credly.com/badges/378efdb2-4c89-4067-a9ae-cc0de12d5286/public_url"],
    ["GitHub Copilot", "https://learn.microsoft.com/api/credentials/share/en-us/RojCarranza-7616/1224CDAF8D8D0C73?sharingId=3B7D49A98381F416"],
    ["AWS Certified Cloud Practitioner", "https://www.credly.com/badges/3035dead-8324-41e9-ab28-c11d223b305a/public_url"],
    ["Microsoft Certified: Azure Fundamentals", "https://learn.microsoft.com/api/credentials/share/en-us/RojCarranza-7616/8F73C75DCC2DCEF6?sharingId=3B7D49A98381F416"],
  ]) {
    await expect(page.getByRole("link", { name }), name).toHaveAttribute("href", record);
  }
});

test("every page holds no phone number, and no email address but the one Roj chose to show", async ({ page }) => {
  for (const address of pages) {
    await page.goto(address);
    const source = await page.content();
    const emails = source.match(/[\w.+-]+@[\w-]+(?:\.\w+)+/g) ?? [];
    expect(emails.filter((email) => email !== "rojjamescarranza@gmail.com"), address).toEqual([]);
    expect(source, address).not.toMatch(/tel:/i);
    expect(source, address).not.toMatch(/\d(?:[ ().-]*\d){8,}/);
  }
});

// One line for each row of words on the page.
async function rowsOf(pdf) {
  const task = getDocument({ data: new Uint8Array(pdf) });
  const document = await task.promise;
  const pages = [];
  for (let number = 1; number <= document.numPages; number++) {
    const { items } = await (await document.getPage(number)).getTextContent();
    pages.push(items.map((item) => item.str + (item.hasEOL ? "\n" : "")).join(""));
  }
  await task.destroy();
  return pages.join("\n");
}

const textOf = async (pdf) => (await rowsOf(pdf)).replace(/\s+/g, " ");

test.describe("saving the CV with scripts off", () => {
  test.use({ javaScriptEnabled: false });

  test("the button saves the whole CV as a PDF", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("link", { name: "Save as PDF" });
    // Playwright's Chromium has no PDF viewer and saves the file even without this mark; a visitor's Chrome opens it.
    await expect(button).toHaveAttribute("download");
    const saving = page.waitForEvent("download");
    await button.click();
    const download = await saving;
    expect(download.suggestedFilename()).toBe("roj-carranza-cv.pdf");
    const text = await textOf(await readFile(await download.path()));
    for (const part of [
      "linkedin.com/in/rojcarranza",
      "github.com/rojcarranza",
      "rojjamescarranza@gmail.com",
      "Zeenoh",
      "Spring Boot",
      "Bachelor of Science",
      "Claude Certified Architect – Foundations",
      "Personal projects: github.com/rojcarranza",
      "Coach and Mentor Award",
      "Azure Fundamentals",
    ]) {
      expect(text).toContain(part);
    }
  });
});

// A PDF stores where letters stand, not spaces, so the spaces read back differ between Chrome versions.
const lettersOf = async (pdf) => (await textOf(pdf)).replaceAll(" ", "");

// Only words Roj approved go online, and the PDF is a saved copy that a later edit of the page can leave behind.
test("the PDF holds the same words as the page gives it now", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "only Chrome can print a page to a file here");
  const saved = await lettersOf(await readFile("site/roj-carranza-cv.pdf"));
  const now = await lettersOf(await cvPdf(page));
  expect(saved, "run `npm run pdf` after changing the page's words").toEqual(now);
});

// Programs that sort CVs may take the words in the order the PDF draws them, and Chrome draws some styled
// parts last. A skill drawn far from its heading loses its group.
test("the PDF draws its words in reading order, so each skill follows its group's heading", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "only Chrome can print a page to a file here");
  // The style adds "$" before headings and "-" before list items, which are not in the page's own text.
  const withoutMarks = (words) => words.replace(/[\s$-]/g, "");
  const drawn = withoutMarks(await lettersOf(await readFile("site/roj-carranza-cv.pdf")));
  await cvPdf(page);
  expect(drawn).toEqual(withoutMarks(await page.locator("body").textContent()));
});

// Roj chose this place for the dates: software that reads a page in columns can take dates at the right as a
// column of their own, and then mixes up the jobs.
test("each job's dates stand on a row of their own under its title in the PDF", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "the saved file is the same in every browser");
  const rows = (await rowsOf(await readFile("site/roj-carranza-cv.pdf"))).replace(/ *\n */g, "\n");
  await page.goto("/");
  const jobs = await page.locator(".job").evaluateAll((all) =>
    all.map((job) => ["h3", ".when", "h3 + p"].map((part) => job.querySelector(part).textContent.trim()).join("\n")),
  );
  expect(jobs).not.toHaveLength(0);
  for (const titleDatesEmployer of jobs) expect(rows).toContain(`\n${titleDatesEmployer}\n`);
});
