---
translationKey: worklog
title: "worklog"
description: "A work log in SQLite, with no server and no external dependencies."
problem: "The task manager only knows about work that has a ticket, so reviews, meetings and support never get recorded and something is always missing when hours are reported."
decision: "A local plugin on `node:sqlite`: no server to maintain, nothing to compile on install, and no data leaving the machine."
result: "A complete record of the day, including the work that does not fit in any ticket."
year: 2026
category: open-source
role: "Author"
status: "Public"
stack: ["Node", "SQLite", "TypeScript"]
repo: "https://github.com/th3khandev"
article: "serverless-sqlite-worklog"
featured: true
order: 3
---

## Why SQLite and not a service

The log is personal and fits in a file. A service would mean an account, a network hop, latency and one more dependency to maintain — to solve something a local file solves outright.

`node:sqlite` landed in the runtime, so there is nothing to compile at install time either.

<!-- TODO(anthony): point `repo` at the exact repository before publishing. -->
