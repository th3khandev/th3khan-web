---
description: Design tokens — every colour, font and spacing value comes from a token, in both themes.
paths: "apps/**/src/**/*.astro, apps/**/src/**/*.css"
---

# Design tokens

## The rule

**No component declares a literal colour.** Every colour comes from a token defined
in `src/styles/global.css` and exposed to Tailwind through `@theme inline`.

```astro
<!-- GOOD -->
<p class="text-ink-2">…</p>
<div class="border-line bg-surface">…</div>

<!-- BAD — invisible in one of the two themes -->
<p class="text-[#8B9198]">…</p>
<div style="border-color:#1E2226">…</div>
```

The exception is a value that is genuinely not a colour of the system — a Shiki
syntax theme, a third-party embed. Those are configured in one place, never inline.

## Where the values come from

| Layer            | Source                                                                   |
| ---------------- | ------------------------------------------------------------------------ |
| Dark scale       | `.design/Direccion B - Consola.dc.html`                                  |
| Light scale      | `.design/Direccion A - Ficha tecnica.dc.html`                            |
| Accent `#F4AF00` | The 3K monogram in `public/logo.png` — it is the brand, not a decoration |

## The three theme states

A theme is not a boolean. The viewer has three states and all three must resolve:

```css
:root                          /* light — the unmarked default */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { … }   /* system dark, no explicit choice */
}
:root[data-theme="dark"] { … }            /* explicit choice always wins */
```

**A colour whose only definition sits inside a media query or a `[data-theme]` block
never applies in the unmarked state.** That is the classic unreadable-page bug: one
theme's text on the other theme's background. Before shipping, scan the stylesheet
for any custom property declared in only one of the three blocks.

## The accent has two tokens, and confusing them is an accessibility bug

```
--accent       #F4AF00 in both themes   fills, rules, dots
--accent-ink   #8A6200 light / #F4AF00 dark   the accent WHEN IT IS TEXT
--on-accent    text sitting on an accent fill
```

`#F4AF00` on the light background is **1.9:1** — it fails every contrast threshold.
Amber as a link or as small text always uses `--accent-ink`.

```astro
<!-- GOOD -->
<a class="text-accent-ink">…</a>
<span class="bg-accent text-on-accent">…</span>

<!-- BAD — unreadable in light theme -->
<a class="text-accent">…</a>
```

## Spacing, borders and shape

The system is **1px rules and flat surfaces**. No shadows, no rounded cards. A grid
separator is `gap-px` over a `bg-line` container, letting the background show
through — not a `border` on every child.

Rounded corners are reserved for genuinely round things: the logo, a status dot.

## Typography

Two families, both loaded through Astro's Fonts API and self-hosted:

| Token         | Family         | Used for                            |
| ------------- | -------------- | ----------------------------------- |
| `--font-sans` | Space Grotesk  | Headlines, interface, body copy     |
| `--font-mono` | JetBrains Mono | Data, labels, dates, code, metadata |

Uppercase mono labels carry `tracking-[0.16em]`. Numbers that line up in columns get
`tabular-nums`, which is already set globally on `html`.

## Adding a token

Three edits, none optional:

1. The value in `:root`
2. The value in **both** dark blocks — the media query and the `[data-theme]` one
3. The mapping in `@theme inline`, so a Tailwind utility exists for it

A token added to only one of the dark blocks works until a visitor toggles the
theme, and then it does not.
