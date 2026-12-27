// From piece 9 in VISION.md. A program finds each part of the CV by its two comments, so a line of the CV
// outside them would never be brought up to date.
import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const parts = {
  "site/index.html": {
    headline: "h1",
    profile: "h1 ~ .lead",
    certificates: ".certs > *",
    numbers: ".numbers > *",
    jobs: ".job",
    skills: ".tree > *",
    community: "#skills + section .rows > *",
    languages: "#skills + section + section .rows > *",
    education: "#education .rows > *",
  },
  "cv/projects-and-awards.html": {
    projects: "ul > *",
    awards: "dl > *",
  },
};

for (const [file, selectors] of Object.entries(parts)) {
  test(`${file} has each part of the CV, whole and alone, between two comments on lines of their own`, async ({ page }) => {
    const source = await readFile(file, "utf8");
    const comments = [...source.matchAll(/^<!-- (\/?cv:.+) -->$/gm)].map(([, name]) => name);
    expect(comments).toEqual(Object.keys(selectors).flatMap((name) => [`cv:${name}`, `/cv:${name}`]));

    await page.setContent(source);
    for (const [name, selector] of Object.entries(selectors)) {
      const [between, expected] = await page.evaluate(
        ([name, selector]) => {
          const comments = document.createTreeWalker(document, NodeFilter.SHOW_COMMENT);
          while (comments.nextNode().data !== ` cv:${name} `);
          const between = [];
          for (let node = comments.currentNode.nextSibling; node.data !== ` /cv:${name} `; node = node.nextSibling) {
            if (node.nodeType !== Node.TEXT_NODE || node.data.trim()) between.push(node);
          }
          const expected = [...document.querySelectorAll(selector)];
          return [between, expected].map((nodes) => nodes.map((node) => node.textContent));
        },
        [name, selector],
      );
      expect(expected.length, name).toBeGreaterThan(0);
      expect(between, name).toEqual(expected);
    }
  });
}
