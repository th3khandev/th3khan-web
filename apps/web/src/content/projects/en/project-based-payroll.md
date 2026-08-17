---
translationKey: project-based-payroll
title: "Payroll with per-project variable calculation"
description: "Multiple employee types, man-hour rates, per-project variables and custom settlements, with GraphQL between modules."
problem: "Every project had its own pay rules and the calculation ended up in a separate spreadsheet, so the official payroll and the real one never quite matched."
decision: "Model per-project variables as data rather than as special cases in code, and expose them over GraphQL so each module asks for exactly what it needs."
result: "Adding a contract type stopped being a code change and became one more record."
year: 2022
category: platforms
role: "Full-stack development"
status: "Client work, no publishable code"
stack: ["Laravel", "GraphQL"]
order: 9
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
