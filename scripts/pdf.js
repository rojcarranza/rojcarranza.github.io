// Saves the home page, in its print look, as the PDF that visitors download.
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const site = new URL("../site/", import.meta.url);
const origin = "http://cv.invalid";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
// Chrome refuses the page's font over file://, so the files are answered as a website.
await page.route(`${origin}/**`, (route) => {
  const path = new URL(route.request().url()).pathname;
  return route.fulfill({ path: fileURLToPath(new URL(path === "/" ? "index.html" : path.slice(1), site)) });
});
await page.goto(`${origin}/`, { waitUntil: "networkidle" });
await page.pdf({
  path: fileURLToPath(new URL("roj-carranza-cv.pdf", site)),
  preferCSSPageSize: true,
  tagged: true,
  outline: true,
});
await browser.close();
