---
translationKey: worklog
title: "worklog"
description: "A work log in SQLite, with no server and no external dependencies."
problem: "The task tracker only knows about work that has a ticket, so reviews, meetings and support never get recorded — and reported hours are always short."
decision: "A local plugin on `node:sqlite`: no server to maintain, nothing to compile, and no data leaving the machine."
result: "A complete record of the day, including the work that fits in no ticket."
year: 2026
stack: ["Node", "SQLite", "TypeScript"]
featured: true
order: 1
draft: true
---

Seed case to validate the collection. Real content lands in M17.
