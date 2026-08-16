---
description: Hard rule — everything written in this repository is in English. Code, comments, docs, logs, commits.
paths: "**"
---

# Language policy

## The rule

**Everything that lives in this repository is written in English.** No exceptions,
no "just this one comment", no mixed sentences.

| Artifact                                              | Language | Example                                            |
| ----------------------------------------------------- | -------- | -------------------------------------------------- |
| Identifiers (components, functions, variables, files) | English  | `ProjectCard`, `getLocaleFromUrl`, `byNewest`      |
| Code comments and JSDoc                               | English  | `// The feed is a file, not a directory: no slash` |
| Commit messages and PR titles/bodies                  | English  | `feat(home): add stat bar and selected work`       |
| Test names                                            | English  | `localeFromId_throws_when_folder_is_not_a_locale`  |
| Rules, `AGENTS.md`, `README.md`                       | English  | this file                                          |
| Content collection field names                        | English  | `translationKey`, `pubDate`, `featured`            |
| Branch names                                          | English  | `feature/home-layout`                              |

Conversation between us — chat, planning documents under `docs/`, estimates — stays
in Spanish. That is the **only** place Spanish belongs.

## Where user-facing Spanish actually lives

The site is bilingual, so half the visible copy is Spanish. **That copy lives as
data, never scattered through the code.**

- **UI strings** live in `src/i18n/ui.ts`, keyed in English: `'home.selectedWork'`.
- **Page content** lives in `src/content/**` and `src/data/**`, one file per locale.
- **Components** never hardcode a visible sentence in either language.

```astro
<!-- GOOD — the key is the contract, the dictionary owns the wording -->
<h2>{t('home.selectedWork')}</h2>

<!-- BAD — a Spanish sentence welded into a component -->
<h2>Trabajo seleccionado</h2>
```

Identifiers stay English even when the string they render is Spanish:

```astro
<!-- GOOD -->
function ProjectCard({ project, locale }: Props)

<!-- BAD -->
function TarjetaDeProyecto({ proyecto, idioma }: Propiedades)
```

## Why this is a hard rule and not a preference

1. **Mixed-language code is unsearchable.** Grepping `post` finds half of it and
   `articulo` finds the other half, and neither finds everything.
2. **Every tool in the stack speaks English.** Astro, Vite, Tailwind, Biome and
   their error messages are English. A Spanish identifier next to `CollectionEntry`
   reads as an accident.
3. **Accents break things.** `descripción`, `día` in identifiers, file names or
   slugs cause encoding problems in CI, on Linux and in URLs. A real bug class,
   not taste.
4. **This repository is a portfolio piece.** It will be read by people evaluating
   whether to hire the author. Mixed-language code is the first thing a reviewer
   notices, and it never reads as deliberate.

## What to do when you find Spanish in the code

Fix it in the change you are already making. Do not open a separate cleanup task,
and do not leave it because "it was already there". If it is a large rename that
would bury your diff, raise it separately — but never half-translate a file.

## For AI agents working in this repository

This rule overrides any instinct to mirror the language of the conversation. The
person driving you writes to you in Spanish; **you still write English into the
files.** If you are about to write a Spanish comment because the prompt was in
Spanish, stop — that is exactly the failure this rule exists to prevent.
