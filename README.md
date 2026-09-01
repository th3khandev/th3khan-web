# th3khan.dev

Personal site, portfolio and blog. Bilingual Spanish/English, statically built,
no client-side framework on the critical path.

**Live at [th3khan.dev](https://th3khan.dev)** · built by
[Anthony García](https://github.com/th3khandev)

## Stack

| Layer     | Choice                    | Why                                                             |
| --------- | ------------------------- | --------------------------------------------------------------- |
| Framework | Astro 7                   | Ships HTML. JavaScript only where an island genuinely needs it  |
| Styling   | Tailwind 4                | Tokens defined once in CSS, exposed as utilities via `@theme`   |
| Content   | Content Collections + Zod | Frontmatter is validated at build time, so a bad entry fails CI |
| i18n      | Astro's native routing    | Spanish at the root, English under `/en/`, no redirect hop      |
| Islands   | Vue 3                     | Reserved for the parts that need state                          |
| Fonts     | Astro Fonts API           | Space Grotesk and JetBrains Mono self-hosted, no CDN request    |
| Images    | `astro:assets` + sharp    | WebP at the right size, dimensions always declared              |
| Lint      | Biome                     | One tool for lint and format                                    |

## Layout

```
apps/web/                 The site
├── src/components/       Presentational components, no data fetching in leaves
├── src/content/          Content collections — one folder per locale
├── src/data/             Page copy that is not a collection
├── src/i18n/             UI strings and the translated route map
├── src/lib/              Pure helpers
├── src/styles/           Design tokens and prose styles
└── public/               Logo, favicons, social card, CV, robots.txt
```

Strategy documents, estimates and the design source live outside this repository.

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

Requires Node 24+ and pnpm 9.

## Conventions worth knowing before contributing

The rules under [`.claude/rules/`](.claude/rules/) are the real contract. The short
version:

- **Everything in the repository is written in English** — identifiers, comments,
  commit messages. The Spanish a visitor reads comes from `src/i18n/ui.ts` and the
  content collections, never from a string welded into a component.
- **No component declares a literal colour.** Every colour is a token, and a theme
  has three states: light, system dark, and an explicit choice. A colour defined in
  only one of them is the classic unreadable-page bug.
- **Mobile first, and the body never scrolls sideways.** Wide content — tables, code
  blocks, diagrams — scrolls inside its own container.
- **Test what can break silently.** The build already validates every content entry
  against its schema; a test asserting the same thing measures nothing.

## Two constraints that look like mistakes

- **TypeScript is pinned to 6.x.** `astro check` needs a programmatic API that the
  native 7.x compiler does not expose yet. Do not "upgrade" it.
- **Biome does not lint `.astro` or the Tailwind CSS.** It only parses the
  frontmatter, so it reports every template variable as unused. `.astro` is covered
  by `astro check`; the exclusions in `biome.json` are deliberate.

## Status

The blog ships dark behind `BLOG_ENABLED` in `src/consts.ts`: the articles, the
components and the route files are all in the repository, but the routes, the feeds
and every link pointing at them stay out of the build. Going live mattered more than
going live complete.
