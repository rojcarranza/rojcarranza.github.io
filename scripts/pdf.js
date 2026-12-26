// Saves the CV that visitors download.
import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { cvPdf } from "../cv/build.js";

const browser = await chromium.launch({ channel: "chrome" });
await writeFile(new URL("../site/roj-carranza-cv.pdf", import.meta.url), await cvPdf(await browser.newPage()));
await browser.close();
