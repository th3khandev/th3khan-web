---
description: Branches, commit messages, and the checks that run before pushing.
paths: "**"
---

# Commits and branches

## Branches

```
main                       what production serves
feature/<short-slug>       feature/home-layout, feature/assistant-endpoint
fix/<short-slug>           fix/rss-trailing-slash
```

A single-maintainer repository does not need a `develop` layer. When CI/CD lands,
`main` is what deploys, so `main` stays green.

## Commit messages

**Conventional Commits, in English, no AI attribution, no co-authors, no emoji.**

```
feat(home): add stat bar and selected work sections
fix(seo): drop trailing slash from the RSS link
refactor(i18n): move route slugs out of the components
chore(deps): bump astro to 7.2.2
docs(rules): add design tokens rule
```

Scope is the area of the site — `home`, `blog`, `work`, `i18n`, `seo`, `design`,
`assistant` — not the layer. `feat(components)` says nothing about what changed.

The body, when there is one, explains **why**. The diff already shows what.

Forbidden in any commit message:

```
🤖 Generated with Claude Code
Co-Authored-By: Claude <…>
```

## Agents never commit on their own

Finishing a change is not permission to commit it. **Commit only when asked
explicitly**, and never `--no-verify`, never `--force` on a shared branch.

If a hook fails, fix what it is complaining about. Bypassing a hook is how a
formatting rule quietly stops applying to half the codebase.

## Before pushing

```bash
pnpm lint            # Biome over TypeScript and JavaScript
pnpm check           # astro check over the .astro files
pnpm build           # the build is the schema validation
git diff --staged    # read it. Every time.
```

All three have to pass. The build is not optional here: it is what validates every
content entry against its Zod schema, so a broken frontmatter only shows up there.

Reading your own staged diff catches the leftover `console.log`, the commented-out
block and the API key pasted in to test something — reliably, and faster than any
review.

## One PR does one thing

A branch that adds the home page and also reformats four unrelated files is two
PRs. The review of the second one hides the first.
