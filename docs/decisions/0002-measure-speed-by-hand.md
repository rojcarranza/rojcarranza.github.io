# 0002 Speed is measured by hand, not on every pull request

Status: accepted
Date: 2026-12-27

## Context

The plan asked for a Lighthouse score of at least 95 on the phone setting.
Accessibility, contrast and sideways scrolling have page checks that give the same answer on every run.
A speed score also depends on the machine and the network.

## Options considered

- Run Lighthouse on every pull request and fail below 95.
- Run it by hand on the live page before a release.

## Decision

Run it by hand. For version 1.0.0, Lighthouse 13.9.1 gave the live CV page 100 for performance, accessibility, best practices and search, in three runs.

## Consequences

A pull request cannot fail because a shared runner was slow.
A change that makes the page slow is only seen when someone measures again.

## How we will check that it holds

Before the next release, run Lighthouse on the live page with the phone setting and record the four scores in that release's retrospective.
