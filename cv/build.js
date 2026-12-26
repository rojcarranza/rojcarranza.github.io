// Lays the words of the home page out as a CV on paper, so the site and the PDF share one text.
import { fileURLToPath } from "node:url";

const origin = "http://cv.invalid";
const file = (path) => fileURLToPath(new URL(path, import.meta.url));

export async function cvPdf(page) {
  // Chrome refuses fonts over file://, so the files are answered as a website.
  await page.route(`${origin}/**`, (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({ path: file("../site/index.html") });
    return route.fulfill({ path: file(path.startsWith("/cv/") ? `..${path}` : `../site${path}`) });
  });
  await page.goto(`${origin}/`);
  await page.evaluate(layOut);
  await page.waitForFunction(() => document.styleSheets.length === 1);
  await page.evaluate(() => Promise.all([document.fonts.ready, document.images[0].decode()]));
  return page.pdf({ preferCSSPageSize: true, tagged: true, outline: true });
}

function layOut() {
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const text = (selector, from = document) => {
    const found = from.querySelector(selector);
    if (!found) throw new Error(`The home page has no ${selector}`);
    return found.textContent.trim();
  };
  const element = (tag, className, ...children) => {
    const made = document.createElement(tag);
    if (className) made.className = className;
    made.append(...children);
    return made;
  };
  const cutAtLastComma = (words) => [words.slice(0, words.lastIndexOf(",")), words.slice(words.lastIndexOf(",") + 2)];
  const rows = (command) => {
    const heading = all("h2.cmd").find((h2) => h2.textContent === command);
    if (!heading) throw new Error(`The home page has no section "${command}"`);
    return all(".rows > div", heading.parentElement).map((row) => [text("dt", row), text("dd", row)]);
  };
  const section = (name, ...children) => element("section", "", element("h2", "", name), ...children);
  const labelled = (label, ...words) => element("li", "", element("b", "", `${label}: `), ...words);
  const link = (href) => {
    const made = element("a", "", href.replace(/^https:\/\/(www\.)?|\/$/g, ""));
    made.href = href;
    return element("li", "", made);
  };

  const [name, place] = cutAtLastComma(text("#whoami .lead"));
  const role = text(".job h3");
  document.title = `${name}, ${role}`;
  const portrait = element("img");
  portrait.src = "/cv/portrait.jpg";
  portrait.alt = name;
  const [building, leading] = all(".numbers li").map((item) => item.textContent.trim());

  const jobs = all(".job").map((job) =>
    element(
      "article",
      "",
      element("h3", "", text("h3", job)),
      element("p", "when", text(".when", job)),
      element("p", "at", text("h3 + p", job)),
      element("ul", "", ...all("li", job).map((item) => element("li", "", item.textContent))),
      element("p", "tools", text(".dim", job)),
    ),
  );
  const studies = rows("cat education.txt").map(([degree, where]) => {
    const [school, year] = cutAtLastComma(where);
    return element("article", "", element("h3", "", degree), element("p", "when", year), element("p", "at", school));
  });
  const languages = rows("locale --spoken").map(([language, level]) => `${language} (${level})`);
  const skills = all(".tree > li").map((group) =>
    labelled(text("b", group), all("li", group).map((item) => item.textContent).join(", ")),
  );
  const list = (command) => element("ul", "", ...rows(command).map((row) => element("li", "", row.join(", "))));

  const head = element(
    "header",
    "",
    portrait,
    element(
      "div",
      "",
      element("h1", "", name),
      element("p", "role", role),
      element(
        "ul",
        "contact",
        element("li", "", place.replace(/^t/, "T")),
        link(document.querySelector('#whoami a[href*="linkedin.com"]').href),
        link("https://rojcarranza.github.io"),
        link(document.querySelector('#whoami a[href*="github.com"]').href),
      ),
    ),
  );
  const body = element(
    "main",
    "",
    section("Profile", element("p", "", `${text("#whoami h1 ~ .lead")} ${building}, ${leading.replace(" ", "\u00a0")}.`)),
    section("Work experience", ...jobs),
    section("Education", ...studies),
    section("Skills", element("ul", "", labelled("Languages", languages.join(", ")), ...skills)),
    section(
      "Additional information",
      element(
        "ul",
        "",
        labelled("Certificates", list("ls certificates/")),
        labelled("Community", list("ls community/")),
        labelled("Awards", list("ls awards/")),
      ),
    ),
  );

  all('link, meta[name="theme-color"]').forEach((made) => made.remove());
  const style = element("link");
  style.rel = "stylesheet";
  style.href = "/cv/cv.css";
  document.head.append(style);
  document.body.replaceChildren(head, body);
}
