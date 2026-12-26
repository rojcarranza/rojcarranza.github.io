const form = document.querySelector(".prompt");
const input = form.querySelector("input");
const log = document.querySelector(".log");
const sections = new Map(
  [...document.querySelectorAll(".tabs nav a")].map((link) => [link.hash.slice(1), link]),
);

function print(text) {
  const line = document.createElement("p");
  line.textContent = text;
  log.append(line);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const word = input.value.trim().toLowerCase();
  input.value = "";
  if (!word) return;
  if (word === "clear") {
    log.replaceChildren();
    return;
  }

  print(`$ ${word}`);
  const link = sections.get(word);
  if (link) {
    print(`Showing ${word}`);
    // Setting location.hash does nothing when the address already ends in this section.
    link.click();
    return;
  }
  print(
    word === "help"
      ? `Commands: ${[...sections.keys(), "clear"].join(", ")}`
      : `${word}: command not found. Type help.`,
  );
  form.scrollIntoView({ block: "nearest" });
});

form.hidden = false;
