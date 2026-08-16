---
description: What gets tested on a content site, and what testing it would only be theatre.
paths: "**"
---

# Testing policy

## The rule

**Test what can break silently. Do not test what the build already proves.**

A content site is not an application with business rules, and pretending otherwise
produces a suite that is expensive to maintain and catches nothing.

| Layer         | Tool            | What it covers                                    |
| ------------- | --------------- | ------------------------------------------------- |
| Pure logic    | Vitest          | Locale resolution, route mapping, content helpers |
| Content shape | The Astro build | Frontmatter against the Zod schemas               |
| Real flows    | Playwright      | Navigation, theme, language, the assistant        |

## What the build already proves — do not duplicate it

The content collections validate every entry against a Zod schema at build time.
A missing `translationKey`, a malformed date, a description over 200 characters:
**the build fails**. A test asserting the same thing adds nothing and goes stale the
moment the schema changes.

Same for `astro check`: it type-checks every `.astro`. A test asserting a component
accepts a prop is testing the compiler.

## Unit — Vitest

The functions where a wrong answer is silent and shows up as a bad URL weeks later:

- `localeFromId` / `slugFromId` — the whole bilingual routing rests on them
- `route` / `translatedRoute` — a wrong path is a broken link, not an error
- `byLocale` / `byNewest` — a draft leaking into production is a real failure

Not a component that only renders props. Asserting a `<div>` contains the text it
was given measures nothing.

## End to end — Playwright

Every page ships with at least:

1. **It renders and the title is right** — catches a broken build of that route
2. **Its links resolve** — no 404 from the navigation or the footer
3. **Both themes** — screenshot in light and dark

Plus, once each:

- **The language switcher lands on the counterpart**, not on the other home page
- **The theme survives a reload** — the choice is stored and applied before paint
- **The assistant** (phase 2): a normal answer, a rate-limited answer, and a
  question outside its content returning a refusal instead of an invention

Where state matters, run it in **both themes**. Contrast failures do not appear in
an assertion; they appear in a screenshot.

## A test has to be able to fail

**If the test would still pass with the function gutted, it measures nothing.** That
is the single most useful check before committing one.

```
BAD    expect(posts).toBeDefined()
GOOD   expect(posts.every(p => !p.data.draft)).toBe(true)
```

The second one can fail. The first cannot.

## Assert by absence, not by count

```
BAD    the Spanish index shows 3 posts          ← passes if the filter is broken
                                                  and English happens to be empty
GOOD   3 posts AND none of them is an English entry
```

Counting the right rows is not proving the wrong ones are gone.

## When a test fails after a deliberate change

Update it to the new behaviour. **Never delete it, never loosen the assertion to
make it green.** If the behaviour genuinely changed, the test is the record of that
change.

## The honest scope

This site does not need 80% coverage and chasing it would be waste. It needs the
handful of tests that stop a broken link, a leaked draft and an unreadable theme
from reaching a reviewer who is deciding whether to hire the author.
