---
translationKey: six-models-one-bug
title: "Six models against the same bug"
description: "An in-house benchmark: six LLMs against one real task, with cost, time and code quality measured one by one."
problem: "Everyone compares models with public benchmarks, and none of those numbers answer what a team actually needs to know: what it costs to fix one concrete bug in code that already exists, and whether the fix holds."
decision: "Take a real production bug and hand it to six models under identical conditions: same repository, same statement, same acceptance criteria."
result: "One model burned 311k tokens and $1.01 without fixing anything — eleven times the cost of the only one that did."
year: 2026
category: ai
role: "Design and execution"
status: "Publishable, anonymised"
stack: ["Node", "AI Gateway", "Cost measurement"]
article: "six-models-one-bug"
featured: true
order: 1
---

## How it was measured

Four criteria, none of them arguable except the last:

- Real token cost per run, read from the gateway rather than estimated.
- Wall time to the final diff.
- Does the bug go away? Yes or no, no partial credit.
- Human review of diff quality.

## Results

| Model | Outcome | Cost | Time | Code quality |
| --- | --- | --- | --- | --- |
| Kimi K2.5 | only correct one | $0.09 | 4 m 31 s | Good, with duplication |
| Sonnet 4.6 | partial | flat rate | 1 m 06 s | Excellent, idiomatic |
| Qwen 3.6 Plus | partial | $0.19 | 21 s | Very good, defensive |
| MiniMax M2.7 | partial | $0.15 | 7 m 47 s | In the wrong file |
| Gemma 4 31B IT | partial | $0.05 | 57 s | Acceptable |
| Gemini 3.1 Flash Lite | phantom fix | $1.01 | 2 m 48 s | Poor, no effect |

## What changed afterwards

The most expensive model is not the best one, and neither is the fastest. Since this benchmark, model choice on the team is decided per task type with the cost in front of us, not by reputation.

It also made clear why external verification is needed: five out of six delivered something that looked like a solution.
