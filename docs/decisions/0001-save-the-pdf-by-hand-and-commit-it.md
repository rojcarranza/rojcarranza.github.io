# 0001 The PDF is saved on the author's computer and committed

Status: accepted
Date: 2026-12-27

## Context

Visitors can save the CV as a PDF. Its words come from the home page, and the owner approves its look before it goes online.
The site has no build step: what is in `site/` is what is published.

## Options considered

- Make the PDF while publishing.
- Let each visitor's browser print the page.
- Run `npm run pdf` after a change and commit the file.

## Decision

Run `npm run pdf` and commit `site/roj-carranza-cv.pdf`.

## Consequences

The file that is read in the pull request is the file a visitor gets, and it has its own layout in `cv/`.
It can be left behind by a change to the words, so a page check compares the two.
A change to `cv/` that moves only the layout is not caught: the pages have to be read.

## How we will check that it holds

The page check "the PDF holds the same words as the page gives it now" fails on an outdated file.
