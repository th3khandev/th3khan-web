# th3khan — personal site

Astro 7 static site, bilingual (es/en), deployed to a self-managed VPS.
Strategy documents, estimates and the design source live one level up, outside
this repository: `../docs/`, `../estimaciones/`, `../.design/`.

## Rules

Read these before writing code. They are not suggestions.

| Rule                                                                                             | Covers                                                                             |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| [`.claude/rules/team/language-policy.md`](.claude/rules/team/language-policy.md)                 | **Everything in this repo is written in English** — identifiers, comments, commits |
| [`.claude/rules/code-style/typescript-strict.md`](.claude/rules/code-style/typescript-strict.md) | No `any`, `interface` vs `type`, type-only imports                                 |
| [`.claude/rules/design/tokens.md`](.claude/rules/design/tokens.md)                               | No literal colours. Three theme states. The two accent tokens                      |
| [`.claude/rules/design/responsive.md`](.claude/rules/design/responsive.md)                       | Mobile first. The body never scrolls sideways                                      |
| [`.claude/rules/security/hardening.md`](.claude/rules/security/hardening.md)                     | Headers, secrets, and the assistant endpoint                                       |
| [`.claude/rules/team/testing-policy.md`](.claude/rules/team/testing-policy.md)                   | What to test, and what the build already proves                                    |
| [`.claude/rules/workflows/commit-guidelines.md`](.claude/rules/workflows/commit-guidelines.md)   | Branches, Conventional Commits, pre-push checks                                    |

Detailed responsive technique lives in the `responsive-design` skill under
`.claude/skills/`.

**The one that gets broken most often:** the conversation with the maintainer is in
Spanish, the files are in English. Writing a Spanish comment because the prompt was
in Spanish is exactly the failure the language policy exists to prevent.

## Layout

```
apps/web/               Astro site
├── src/components/     Presentational components, no data fetching in leaves
├── src/content/        Content collections — one folder per locale
├── src/data/           Page copy that is not a collection
├── src/i18n/           UI strings and the translated route map
├── src/lib/            Pure helpers, unit-tested
└── public/             Logo, CV, robots.txt
services/assistant/     Fastify + AI SDK (phase 2)
```

## Commands

Run from the repository root.

| Command        | Does                                               |
| -------------- | -------------------------------------------------- |
| `pnpm dev`     | Dev server on :4321                                |
| `pnpm build`   | Production build **and** content schema validation |
| `pnpm preview` | Serve the build                                    |
| `pnpm check`   | `astro check` — types across `.astro`              |
| `pnpm lint`    | Biome over TypeScript and JavaScript               |
| `pnpm format`  | Biome with writes                                  |

For a long dev session use `pnpm --filter @th3khan/web exec astro dev --background`,
managed with `astro dev status|logs|stop`.

## Two constraints worth knowing before you hit them

- **TypeScript is pinned to 6.x.** `astro check` needs a programmatic API the native
  7.x compiler does not expose yet. Do not "upgrade" it.
- **Biome does not lint `.astro` or the Tailwind CSS.** It only parses the
  frontmatter, so it reports every template variable as unused. `.astro` is covered
  by `astro check`; the exclusions in `biome.json` are deliberate.
