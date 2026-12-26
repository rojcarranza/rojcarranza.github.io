# Vision

Status: draft
Size: small

A personal website that works as Roj Carranza's CV: experience, skills, certificates and pictures from work.
Projects and a blog for technical articles come after it.

## Problem

Someone who wants to know Roj's work has to piece the picture together.
LinkedIn lists the roles and hides the profile from people who are signed out.
GitHub lists every repository, and says nothing about the career behind them.

People solve this today in three ways, and each misses something:

- **A LinkedIn profile** shows roles, but little of the work itself, and needs a sign-in to read.
- **A GitHub profile** shows code, but no career, and leaves the reader to choose where to look.
- **A ready-made portfolio template** is quick, but looks like many others and says little about how its owner works.

## Who it is for

- People who may want to work with Roj and take a few minutes to decide whether to write.
- Engineers and technical leads who want to see how Roj thinks and builds.

## Why now

Twelve years of work, from first engineer role to leading more than 100 engineers, are spread over one long profile and its posts.
There is no single page to send someone who asks about them.

## Appetite

One small first version: the CV, in English, on one page.
The featured projects wait until Roj calls them ready.
A switch to Dutch and an own domain also come later, and the first version leaves room for both.
Anything that would delay that version waits for a later one.

## Principles

- **We choose proof over claims.** A skill sits beside the job it was used in. A number appears only where Roj's own profile or CV states it, and not where the two disagree.
- **We choose a short CV over a complete one.** Each job says what came of it, and older course certificates stay out.
- **We choose reading over effects.** A page works without scripts, and nothing moves unless it helps the reader.
- **We choose already public over interesting.** A fact that is not public yet goes on the site only after Roj says yes to the exact words.
- **We choose our own look on a proven layout.** The arrangement may follow a site we credit, never its code, colors, text or artwork.

## Never

- A phone number or a home address, because a public page cannot be taken back.
- Private projects or an employer's confidential work, because they are not Roj's alone to show.
- Visitor tracking, advertising or a sign-in, because no visitor needs them to read the site.
- Text published in Roj's name that Roj has not read and approved.
- A close picture of colleagues who have not agreed to be on the site.

## Success signal

Roj sends the site's address instead of explaining the work, and people who write mention something they read there.
The first sign to look for is one such message within three months of the first version.

## Decision

Go. The material exists, the pages are few and static, and hosting on GitHub Pages is free for a public repository.

## Done when

- [ ] The site is live at `https://rojcarranza.github.io` over HTTPS.
- [ ] The page follows the agreed layout: a portrait beside the job title, a row of key numbers, then experience beside skills, with a credit to [jinholee.is-a.dev](https://jinholee.is-a.dev/), whose arrangement it follows.
- [ ] [NEEDS CLARIFICATION: which approved design draft the page follows]
- [ ] Every page is in English and says so in its code.
- [ ] The experience, skills, education, certificates and awards match Roj's LinkedIn profile and CV, in words Roj has approved.
- [ ] Every picture was already public in Roj's own posts or profile, and has a text description.
- [ ] The CV saves as a PDF that reads well on paper.
- [ ] [NEEDS CLARIFICATION: whether the first article is part of this version or follows it]
- [ ] The site links to Roj's LinkedIn and GitHub accounts, and both links open.
- [ ] [NEEDS CLARIFICATION: how the contact part invites people, and whether it shows an email address]
- [ ] [NEEDS CLARIFICATION: how much the current job's description says]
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
| [ ] | 2 | The CV: experience, skills, education, certificates and contact | 1 | none | The same checks, and Roj's yes to the words | A visitor can read the whole career and knows how to write |
| [ ] | 3 | The pictures, with descriptions, sized for phone and computer | 2 | none | The same checks, and Roj's yes to each picture | The pictures load fast and none shows a colleague up close |
| [ ] | 4 | The PDF version of the CV | 2 | none | The PDF is opened and read page by page | A visitor can save the CV and print it |
| [ ] | 5 | The last look: speed, keyboard, phone and computer, wrong addresses | 2, 3, 4 | none | Lighthouse, axe and a look in three browsers | Every line under "Done when" is ticked |
