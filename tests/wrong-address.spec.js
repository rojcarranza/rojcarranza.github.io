// From the wrong-address line under "Done when" in VISION.md.
import { expect, test } from "@playwright/test";

test("a wrong address, however deep, shows a page in the site's look that leads to the CV", async ({ page, baseURL }) => {
  const failed = [];
  page.on("response", (response) => {
    if (!response.ok()) failed.push(response.url());
  });
  const answer = await page.goto("/no/such/page", { waitUntil: "networkidle" });
  expect(answer.status()).toBe(404);
  expect(failed, "only the address itself is missing").toEqual([`${baseURL}/no/such/page`]);
  await expect(page.getByRole("heading", { name: "There is no page here" })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 13, 6)");

  await page.getByRole("link", { name: "Go to my CV" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Senior Software, DevOps and AI Engineer");
});
