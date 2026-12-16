---
title: "Draw the Seams: Contracts and Slices"
summary: "Automation can't build a blob. Drawing the lines through it is most of the job, and each line is a contract."
date: 2026-11-25
source: "From my working notes on splitting work for automation, November 2026."
---

Most large work starts as a blob. Automation can't build a blob; it builds well-defined pieces. Honestly, my brain crumbles trying to think about these seams, but drawing them is most of the job.

## 1. The lines are what gets built

> We're taking this blob and drawing lines through it, because those lines are what gets built.

Each line is a contract. Each piece becomes one task with one output, and may need its own approval or deploy path.

## 2. Small flows that build on each other

You can't jump straight from one workflow to everyone's. Break the flow so each step creates building blocks for the next. A design system and component library can be that contract: designers own the library, and everyone else builds from it. Once a contract exists, plan how existing work reaches it.

## 3. Find the seams inside a slice, and verify each piece

Split a feature into vertical slices, then into horizontal parts: front end, back end, data. Then look for seams inside a slice. Front-end state management is a good one: it is the seam between user-facing behaviour and the API requests behind it. A designer knows the transitions and the UI, everything up to the state layer. Below it are decisions engineers understand. Each piece then needs its own verification, building on the pieces before it.

## 4. A handoff is a seam: agree on the artifact

Agree on what crosses the seam, not on a shared tool. A design mock handed over as HTML plus a PNG lets each side keep its own tools. A contract doesn't prove the artifact is good, so plan how to verify it, and keep one source of truth so it doesn't drift.

## 5. Contracts before end-to-end tests

Early in a feature, invest in the isolated contract rather than end-to-end integration. It is faster to build, easier to verify, and simpler for an agent to troubleshoot. End-to-end tests come once the boundaries have settled.
