---
translationKey: six-models-one-bug
title: "Six models against the same bug: who fixed it and what it cost"
description: "My own data on real code. The full table, every model's diff and the usage JSON from one production task."
pubDate: 2026-08-02
category: cost
tags: ["benchmark", "cost", "models"]
draft: true
---

Public benchmarks measure what is easy to measure. None of them answer the question that actually matters when you pick a model for a team: **what it costs to fix one concrete bug in code that already exists, and whether the fix holds.**

So I ran my own. A real production bug — a pending balance miscalculated in a report — and six models under identical conditions: same repository, same statement, same acceptance criteria.

## The rules

No extra help. No hint about where the bug was. One attempt per model. Cost read from the gateway, not estimated. And a single binary criterion for the outcome: the bug goes away or it does not.

## What came out

One of six fixed it. Four delivered something partial that compiled and looked reasonable. The sixth produced a long, confident diff that never touched the problem.

That last one is the uncomfortable data point: **$1.01 and 311k tokens to fix nothing**, eleven times the cost of the one that solved it for $0.09.

## What I took away

Price per token does not predict cost per task. A cheap model that goes around three times costs more than an expensive one that lands first time, and no pricing table tells you which is which in your codebase.

Since then, model choice on the team is decided per task type with measured cost in front of us. And every agent output goes through external verification, because five out of six delivered something that looked like a solution.
