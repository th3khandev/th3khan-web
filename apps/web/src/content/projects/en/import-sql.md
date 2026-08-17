---
translationKey: import-sql
title: "import-sql"
description: "A tool for importing large .sql dumps when phpMyAdmin gives up. Public, with steady organic traffic."
problem: "Importing a few hundred megabytes through phpMyAdmin fails on upload limit, execution time or memory, and it almost never says which of the three."
decision: "A script that reads the file in chunks and executes statement by statement, with visible progress and resumption, without depending on the hosting configuration."
result: "A public tool that still gets organic traffic years after it shipped."
year: 2021
category: open-source
role: "Author"
status: "Public"
stack: ["PHP", "MySQL"]
repo: "https://github.com/th3khandev"
order: 4
---

It came out of my own problem on shared hosting and ended up being the piece of mine that most people have used without knowing who wrote it.

<!-- TODO(anthony): confirm the publication year and point `repo` at the exact repository. -->
