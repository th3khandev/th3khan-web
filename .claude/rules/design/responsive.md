---
description: Mobile-first is the default, not a pass at the end. Breakpoints, wide content and touch targets.
paths: "apps/**/src/**/*.astro, apps/**/src/**/*.css"
---

# Responsive

The detailed technique — container queries, fluid type, grid strategies — lives in
the `responsive-design` skill under `.claude/skills/`. This file is the short list of
rules that apply to **this** site, and the reasons behind them.

## Mobile first, literally

**Write the mobile layout with no prefix, then add `sm:` / `lg:` for wider screens.**
Never the other way around.

```astro
<!-- GOOD — one column by default, three from sm up -->
<div class="grid gap-px sm:grid-cols-3">

<!-- BAD — desktop first, then undone -->
<div class="grid grid-cols-3 gap-px max-sm:grid-cols-1">
```

A desktop-first layout that is "made responsive afterwards" always keeps a few
values that only make sense on a wide screen, and they surface as a horizontal
scrollbar on a phone weeks later.

## The body never scrolls sideways

This site is full of things wider than a phone: benchmark tables, architecture
diagrams, long code blocks. Every one of them scrolls **inside its own container**.

```astro
<div class="scroll-x">
  <table>…</table>
</div>
```

`.scroll-x` is defined in `global.css`. If the page body scrolls horizontally at
360px wide, that is a bug, not a small screen.

## Touch targets and the thumb

Anything tappable is at least **44×44 px** of real touch area, padding included.

The primary navigation on mobile is a fixed bottom bar, not a hamburger dropdown:
fewer lines of JavaScript, and the thumb reaches it without the hand shifting grip.

## Test at these widths

| Width      | Why                                                          |
| ---------- | ------------------------------------------------------------ |
| **360px**  | The narrow Android phone that actually shows up in analytics |
| **768px**  | Tablet portrait, where two-column layouts first make sense   |
| **1280px** | The laptop most reviewers will open the site on              |

And test **in both themes at each width**. Contrast problems do not appear in an
assertion; they appear in a screenshot.

## Text grows when translated

The site is bilingual and Spanish runs roughly 20% longer than English. A layout
that only fits with the English string is broken in the language most visitors will
read.

Never fix a height to make a label fit. Let the box grow, and check the longer
language.

## Images

Every image goes through `astro:assets` so it ships as AVIF/WebP at the right size.
Width and height are always declared: an image without them shifts the layout as it
loads, and that shift is the most irritating thing a reader experiences on a phone.

## Motion

Everything animated respects `prefers-reduced-motion`. The global reset in
`global.css` already collapses durations — do not override it per component.
