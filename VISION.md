# Vision

Status: approved 2026-12-26
Size: small
Implemented in 1.0.0

A personal website that works as Roj Carranza's CV: experience, skills and certificates.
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
The saved CV also names awards and work projects that are already public, and links to GitHub for personal ones.
The featured projects, with their own descriptions, wait until Roj calls them ready.
The blog and its first article follow once the CV is online.
A switch to Dutch and an own domain also come later, and the first version leaves room for both.
Anything that would delay that version waits for a later one.

## Principles

- **We choose proof over claims.** A certificate leads to its public record where Roj has the link. A number appears only where Roj's own profile and CV back it.
- **We choose a short CV over a complete one.** Each job says what came of it, and older course certificates stay out.
- **We choose reading over effects.** The terminal is a look, not a hurdle: every section is plain text on one page, it works without scripts, and nothing keeps moving.
- **We choose already public over interesting.** A fact that is not public yet goes on the site only after Roj says yes to the exact words.
- **We choose our own look on a proven layout.** The arrangement may follow another site, never its code, colors, text or artwork.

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

- [x] The site is live at `https://rojcarranza.github.io` over HTTPS.
- [x] The page follows the agreed layout: a portrait beside the job title, the certificates in AI and cloud, a row of key numbers, then experience beside skills.
- [x] The page has the look of a terminal session, as in the design draft Roj picked: amber text on near-black, one fixed-width font, the portrait drawn in amber dots, the menu as a bar of numbered windows, and a command as the heading of each section.
- [x] A prompt at the end takes `help`, the name of a section and `clear`, and answers any other word with a hint. It is an extra: with scripts off, it is not shown and everything else still works.
- [x] Every page is in English and says so in its code.
- [x] The experience, skills, education and certificates come from Roj's LinkedIn profile, CV and own words, without the older course certificates, in words Roj has approved.
- [x] Every picture was already public in Roj's own posts or profile, and has a text description.
- [x] The CV saves as a PDF that reads well on paper.
- [x] The site links to [Roj's LinkedIn profile](https://www.linkedin.com/in/rojcarranza/) and [GitHub account](https://github.com/rojcarranza), and both lead to the right account.
- [x] The contact part invites people to send Roj a message on LinkedIn or by email, and the address Roj chose is the only email address on the site.
- [x] The current job is described by the kind of work and the tools, and names no internal system.
- [x] The CV page scores at least 95 in Lighthouse for performance, accessibility, best practices and search, on the phone setting.
- [x] Every page can be used by keyboard alone, has no accessibility fault that axe finds, and has text contrast of at least 4.5 to 1.
- [x] No page scrolls sideways from 320 to 1,920 pixels wide, in Safari, Chrome and Firefox.
- [x] A wrong address shows a page in the same look that leads back into the site.
- [x] No page holds a phone number, a home address or a tracker.

## Rules to prove

None: the site is a set of fixed pages with no accounts, saved data or amounts, and its prompt gives fixed answers or moves the reader to a section. No rule has to hold beyond the checks in "Done when".

## Pieces

The design draft, the drafted words and the chosen pictures are kept outside this public repository.
Roj hands them to whoever builds the site, and each goes online only after Roj's yes.

| Done | # | Piece | Needs | Rules | Check | Done when |
|---|---|---|---|---|---|---|
| [x] | 1 | An empty home page in the terminal look, built and put online by GitHub | - | none | The site's build and page checks on the pull request | The home page is live at its address |
| [x] | 2 | The CV: job title, key numbers, experience, skills, education, certificates, awards, contact with both links, and the layout credit | 1 | none | The same checks, and Roj's yes to the words | A visitor can read the whole career and knows how to write |
| [x] | 3 | The portrait and the pictures from work, with descriptions, sized for phone and computer | 2 | none | The same checks, and Roj's yes to each picture | The pictures load fast, and none shows a colleague up close who has not agreed |
| [x] | 4 | The PDF version of the CV | 2 | none | The PDF is opened and read page by page | A visitor can save the CV and print it |
| [x] | 5 | The prompt at the end, and the page for a wrong address | 2 | none | The same checks, each command typed once, and one visit with scripts off | A visitor can type a section's name and land there, and a wrong address leads back to the CV |
| [x] | 7 | A headline and profile that cover DevOps and AI, the certificates near the top with links to their records, an email address, and a shorter page: no layout credit, awards, tools under each job or pictures from work | 2, 4, 5 | none | The same checks, and Roj's yes to the words | A visitor sees at once that Roj builds software, pipelines and AI workflows, and can write by email |
| [x] | 8 | The PDF in the structure of Roj's own CV document: photo and links, profile, certificates, work experience, projects, education, skills, community, languages and awards | 4, 7 | none | The PDF is opened and read page by page, and Roj's yes to its look and photo | The saved CV reads like a professional CV on paper |
| [x] | 6 | The last look: speed, keyboard, phone and computer | 2, 3, 4, 5, 7, 8 | none | Lighthouse, axe and a look in three browsers | Every line under "Done when" is ticked |
| [x] | 9 | Invisible comments around each part of the CV, and the projects and awards of the saved CV in a small file of their own with the same comments, so that a program can bring one part up to date and leave the rest as it is | 7, 8 | none | The same checks, and the page and the saved CV compared with the ones before | The page looks the same, the saved CV has the same words, and each part stands between its two comments |
