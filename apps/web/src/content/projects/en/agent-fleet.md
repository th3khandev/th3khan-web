---
translationKey: agent-fleet
title: "Five agents inside a real team"
description: "A fleet where every agent has its own role, model and channel, each with its own gateway and workload, on a VPS with rootless Docker."
problem: "A generic assistant shared by a whole team helps nobody: no one knows what to ask it, no one trusts what it answers, and the cost arrives as a single invoice with no owner."
decision: "One agent per function, each with its own role, model, channel and gateway key. Isolated in rootless containers, on a private network, with access to nobody's machine."
result: "Five agents in production with cost attributable per function, on a server that fits in a small VPS."
year: 2026
category: ai
role: "Architecture and operations"
status: "Anonymised, no client code"
stack: ["Docker", "Tailscale", "MySQL", "Discord"]
featured: true
order: 2
---

## The separation everything rests on

Every agent runs in its own unprivileged container and sees only what it needs. The one answering the team in chat has no terminal; the one executing tasks has no public channel.

## What broke

Most failures were not the model's: they were operational. A container with no memory limit, a rotated key with a stale secret, a channel that retried every failure until it doubled a day's spend.
