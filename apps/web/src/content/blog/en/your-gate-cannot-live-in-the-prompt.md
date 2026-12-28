---
translationKey: gate-not-in-prompt
title: "Your gate cannot live in the prompt"
description: "A system instruction is a suggestion; a database constraint is a guarantee. How I blocked incomplete tasks from being sent where blocking actually works."
pubDate: 2026-08-14
category: agents
tags: ["agents", "architecture", "gates"]
featured: true
draft: true
---

For months the rule lived where it almost always lives: in the system prompt. "Do not send a task if required information is missing." The agent obeyed almost every time, and that *almost* is the entire problem.

A prompt is a statistical suggestion. It works until the context fills up, until the user insists, until the instruction competes with another one that looks like it. And when it fails there is no error, no exception, nothing in the logs: there is a badly created task nobody looks at until someone executes it.

## Move the rule down to the database

The fix was not writing a better prompt. It was moving the condition somewhere the agent gets no vote: a table of required fields per task type, and a check on the write path.

```ts
// lib/gate.ts
export function assertSendable(fields: TaskField[]) {
  const blocking = fields.filter((f) => f.required && f.value === 'UNKNOWN')
  if (blocking.length) throw new GateError(blocking)
}
```

Nobody gets around it: not the interface, not a direct API call, not a user with an admin role. There is no alternative route because there is no other door.

> If the rule can be written as a condition, it does not belong in the prompt.

The difference is one of category, not of degree. With the rule in the prompt, the hit rate is a number that moves on its own whenever you change models. With the rule in the schema, the number is one hundred and stops being interesting.

## What stays in the prompt

Not everything moves down. The prompt is still the right place for judgement rather than condition: how to word a description, what tone to use with the team, when a story is worth splitting in two. None of that can be expressed as a check, and forcing it produces rigid rules the team ends up routing around.

The question I use to decide is simple: **can I write this as an `if` that returns true or false without ambiguity?** If yes, it is a gate and it goes in code. If no, it is judgement and it goes in the prompt.

## What you gain on top

Moving the rule into the schema produced two effects I was not aiming for.

First: every operation goes through the agent's service account, so authorship auditing stops being optional. An operation that cannot be recorded fails, and knowing what the agent wrote versus what a person wrote stopped depending on anyone's memory.

Second: only one file imports the provider SDK. Changing model or provider became writing a class, not rewriting the application. That was not the goal, but it is the natural consequence of keeping the logic out of the prompt.

## The cost

There is one, and it is worth saying. A database gate is slower to change than a line in a prompt: there is a migration, there is a deployment, you have to think first. That friction is exactly what makes the rule hold, and also what makes a badly designed gate hurt more.

Which is why not everything should be a gate. Only what, if it fails silently, somebody discovers too late.
