---
translationKey: pr-review-dimensions
title: "AI pull request review in six dimensions without driving the team mad"
description: "Why one comment and not twelve, and why each dimension is its own status check instead of a single verdict."
pubDate: 2026-06-23
category: team
tags: ["review", "ci", "team"]
draft: true
---

The first version left twelve comments per pull request. Technically correct, nearly all of them. The team stopped reading them within two weeks, which is exactly what happens when a tool talks more than the people do.

## One comment, six dimensions

The second version leaves **one**, with six blocks: correctness, security, performance, tests, style and clarity. Each block says what it found, or that it found nothing.

One comment gets read. Twelve get collapsed.

## Why each dimension is its own check

A single verdict forces a choice between blocking on everything and blocking on nothing. Splitting each dimension into its own status check lets security block the merge while style only reports, and that decision lives in the repository settings instead of in the reviewer's head.

## What I did not delegate

Approval. Automated review flags; a person decides. The moment a bot can approve its own judgement, nobody is watching the process any more.
