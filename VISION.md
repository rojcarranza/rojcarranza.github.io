# Vision

Status: draft
Size: small

A personal website that shows Roj Carranza's professional software work and experience, with a blog for technical articles.

## Problem

Someone who wants to know Roj's work has to piece the picture together.
LinkedIn lists the roles and hides the profile from people who are signed out.
GitHub lists every repository, and does not say which ones to read first or what each one shows.
No place holds technical articles yet.

People solve this today in three ways, and each misses something:

- **A LinkedIn profile** shows roles, but little of the work itself, and needs a sign-in to read.
- **A GitHub profile** shows code, but no career, and leaves the reader to choose where to look.
- **A ready-made portfolio template** is quick, but looks like many others and says little about how its owner works.

## Who it is for

- People who may want to work with Roj and take a few minutes to decide whether to write.
- Engineers and technical leads who want to see how Roj thinks and builds.
- Readers of a technical article who then want to know who wrote it.

## Why now

The public projects now have releases, documents and measured results worth showing.
There is no single page to send someone who asks about them.

## Appetite

One small first version: the pages in the agreed wireframe and one article.
Anything that would delay that version waits for a later one.

## Principles

- **We choose proof over claims.** A skill or result links to the work that shows it. A number appears only where a project measured it.
- **We choose a few projects over all of them.** Each featured project says what the problem was, what was built and what came of it.
- **We choose reading over effects.** A page works without scripts, and nothing moves unless it helps the reader.
- **We choose already public over interesting.** A fact that is not public yet goes on the site only after Roj says yes to the exact words.
- **We choose our own design over a familiar one.** Other sites inspire what a page answers, never its code, text, layout or artwork.

## Never

- A phone number or a home address, because a public page cannot be taken back.
- Private projects or an employer's confidential work, because they are not Roj's alone to show.
- Visitor tracking, advertising or a sign-in, because no visitor needs them to read the site.
- Text published in Roj's name that Roj has not read and approved.

## Success signal

Roj sends the site's address instead of explaining the work, and people who write mention something they read there.
The first sign to look for is one such message within three months of the first version.

## Decision

Go. The material exists, the pages are few and static, and hosting on GitHub Pages is free for a public repository.

## Done when

- [ ] The site is live at `https://rojcarranza.github.io` over HTTPS.
- [ ] [NEEDS CLARIFICATION: which wireframe layout is agreed, and which approved design draft it follows]
- [ ] [NEEDS CLARIFICATION: which projects are featured]
- [ ] The about text, experience and skills match Roj's LinkedIn profile, in words Roj has approved.
- [ ] [NEEDS CLARIFICATION: the topic of the first article] It is live, and an RSS feed lists it.
- [ ] [NEEDS CLARIFICATION: how the contact part invites people, and whether it shows an email address]
- [ ] Every page scores at least 95 in Lighthouse for performance, accessibility, best practices and search, on the phone setting.
- [ ] Every page can be used by keyboard alone, has no accessibility fault that axe finds, and has text contrast of at least 4.5 to 1.
- [ ] No page scrolls sideways from 320 to 1,920 pixels wide, in Safari, Chrome and Firefox.
- [ ] A wrong address shows a page that leads back into the site.
- [ ] No page holds a phone number, a home address or a tracker.

## Rules to prove

None: the site is a set of fixed pages with no accounts, saved data, amounts or changing states, so no rule has to hold beyond the checks in "Done when".

## Pieces

| Done | # | Piece | Needs | Rules | Check | Done when |
|---|---|---|---|---|---|---|
| [ ] | 1 | An empty home page in the approved design, built and put online by GitHub | - | none | The site's build and page checks on the pull request | The home page is live at its address |
| [ ] | 2 | Work: the featured projects, each with its own page | 1 | none | The same checks, and every link answers | A visitor can go from the home page to each project and its code |
| [ ] | 3 | About, experience, skills and contact | 1 | none | The same checks, and Roj's yes to the words | A visitor can read the career and knows how to write |
| [ ] | 4 | Writing: the article list, the first article and the RSS feed | 1 | none | The same checks, and the feed is valid | The first article is live and listed |
| [ ] | 5 | The last look: speed, keyboard, phone and computer, wrong addresses | 2, 3, 4 | none | Lighthouse, axe and a look in three browsers | Every line under "Done when" is ticked |
