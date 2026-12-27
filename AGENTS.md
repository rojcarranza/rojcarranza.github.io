# Working on this repository

This repository holds a personal website: professional software work, experience, skills and technical articles.
It is public, so every document, commit and pull request is too. Never add a phone number or a home address, and add a fact that is not already public only after the owner says yes to its exact words.

## Plan first

This project is planned before it is built, one stage at a time: `VISION.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/BUILD-PLAN.md`.
A project whose `VISION.md` says `Size: small` has that one document.

- Run `sh scripts/plan-first.sh status` before you start. It names the open stage. Do that stage, then stop.
- A stage is approved when its document says `Status: approved <date>` on the main branch. The project owner approves it by merging the pull request that says so. Never merge it yourself, and never read a yes in a chat as the approval.
- Until the build plan is approved, write no product code, scaffold nothing, add no dependency or build file, and open no task or pull request for the build. Prototype and spike code stays in `docs/prototype/` and is thrown away.
- If asked to build before then, refuse, and name the document that is missing or not approved.
- A piece is done when its row in the build plan is marked `[x]`, its check passes, and `sh scripts/proofs.sh` accepts every rule it names. Never claim more than that output shows.
- Only the owner drops or changes a rule to prove, by merging a pull request with documents alone.
- Never edit this section, `scripts/plan-first.sh`, `scripts/proofs.sh` or `.github/workflows/plan-first.yml` to get past a refusal.

## The site

- `site/` is the whole website, in plain HTML and CSS with no build step. One small script, `site/prompt.js`, runs the prompt at the end, and everything else works without it. Every file in it goes online, and nothing outside it does.
- `npm ci` installs the page checks. `npm test -- --project=chrome` runs them in the Chrome you have.
- `npx playwright install firefox webkit` adds the other two browsers. The pull request runs all three.
- `cv/` lays the home page's words out as the CV that visitors download. The projects and awards, which the page leaves out, stand in `cv/projects-and-awards.html`. `npm run pdf` saves it as `site/roj-carranza-cv.pdf`. Run it after any change to the career words or to `cv/`, read the pages, and commit the file; a check fails when its words are out of date.
- Two comments, such as `<!-- cv:jobs -->` and `<!-- /cv:jobs -->`, stand around each part of the CV, so that a program can bring one part up to date and leave the rest as it is. Keep both, each on a line of its own, and put a new line of the CV between them.
- `npm start` shows the site at `http://127.0.0.1:4173`, and answers a wrong address with `site/404.html` as GitHub Pages does.
- `.github/workflows/site.yml` checks every pull request, and publishes `site/` after a merge into main.
- Load nothing from another site: fonts and pictures live in `site/`.
