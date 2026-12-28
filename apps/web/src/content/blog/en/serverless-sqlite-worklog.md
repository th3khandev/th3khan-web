---
translationKey: worklog-sqlite
title: "A work log in SQLite with no server and no dependencies"
description: "Work that does not fit in a ticket never gets recorded, and something is always missing when hours are reported. A small plugin to fix it."
pubDate: 2026-07-07
category: architecture
tags: ["sqlite", "node", "tooling"]
draft: true
---

The task manager only knows about work that has a ticket. Reviews, meetings, the half-hour support call, helping a colleague: none of it exists as far as the system is concerned, and by the end of the week the hours report does not match the day you actually had.

## Why a file and not a service

The log is personal and fits in a file. A service would mean an account, a network hop, latency and one more dependency to maintain — to solve something a local file solves outright.

With `node:sqlite` in the runtime there is nothing to compile at install time either, which was the other reason tools like this end up abandoned.

## What it does

Write a line, query by date range, export the day when it is time to report. Nothing else. A tool that does three things gets used; one that does fifteen gets configured once and forgotten.

## What I learned

The value was not in the database. It was in dropping the cost of writing something down to near zero. If recording a note costs opening a tab, it does not get recorded.
