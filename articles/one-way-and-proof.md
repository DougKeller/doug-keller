---
title: One Way, and Proof Over Claims
summary: "How I review: one way to do each thing, enforced by a check that can fail, and proof from a real run instead of a claim."
date: 2026-12-15
source: "The rules I apply when I review code, and the corrections I make most often, 2026."
---

These are the standing rules I review against, in my own work and in the agents I run. They come from corrections I have made again and again.

## 1. One way to do each thing

For any given thing a codebase does, there is exactly one way to do it. Two ways to log means half the lines can't be queried. Two ways to configure means one path is untested. A second way is not flexibility; it is a defect that hasn't been observed yet. Prefer a maintained package or the platform's existing pattern over custom code, and build no fallbacks.

> I just want to make sure we're not introducing new ways of performing these types of tests.

## 2. A rule needs a check that can fail

A rule is enforced only when a check validates every instance and refuses anything that does it another way. A check that cannot fail is worse than no check, because it reports success. Prose doesn't fail a build. If a rule is wrong, change the rule; don't step around it.

## 3. Proof from a real run

Tests passing is not proof that a change does anything. An observability change is proved by a line arriving where a person will look for it. A UI change is proved by a screenshot of the real page that matches the mock I reviewed.

> I expected visual proof here as a screenshot, not just a diff image.

I don't add tests that only pin a fix in place. Propose a test when real behaviour needs proof.

## 4. Root cause before fix

Don't propose a fix until the root cause is understood and shown with evidence. An absence of evidence is not evidence: a missing log line has a harmless explanation and a broken one, and you can't tell them apart until you check. Never mask an error state.

## 5. No arbitrary limits

Every number needs a reason and one home.

> My concern is setting multiple limits in multiple places.

## 6. Replace, don't shim

When a better way exists, it becomes *the* way, and every old use moves in the same change. No deprecated path kept alive, no compatibility shim. A legacy path kept for existing callers is a second way wearing a reasonable-sounding hat.
