---
description: TypeScript and Astro conventions — types, naming, component shape
paths: "apps/**/src/**/*.ts, apps/**/src/**/*.astro"
---

# TypeScript and Astro conventions

Language is covered by `team/language-policy.md`: **code, comments and docs in
English; the Spanish a visitor reads comes from `src/i18n/ui.ts` and the
content collections.**

## No `any`

```ts
// GOOD
async function loadEntry<T>(path: string): Promise<T>

// BAD — turns off the compiler exactly where the data comes from outside
async function loadEntry(path: string): Promise<any>
```

`unknown` when the shape is genuinely unknown, then narrow it. `any` propagates
silently through every call site it touches.

No `@ts-ignore`. `@ts-expect-error` with a comment explaining why, when there is a
real reason.

## `interface` for shapes, `type` for unions

```ts
interface ProjectData {
  id: string;
  title: string;
  translationKey: string;
}

type PostStatus = "draft" | "scheduled" | "published";
```

A union of string literals beats an enum: it is erased at compile time and matches
the JSON the API actually sends.

## Type-only imports

```ts
import type { ProjectData } from "../lib/content.js";
import { loadEntry } from "@/lib/api";
```

Keeps types out of the runtime bundle and makes the dependency obvious.

## Component shape

```tsx
interface ClientCardProps {
  client: ProjectData;
  onSelect?: (id: string) => void;
}

export function ClientCard({ client, onSelect }: ClientCardProps) { … }
```

- Named exports for components; the default export is reserved for route files,
  which the framework requires
- Props typed by an interface named `<Component>Props`
- Destructure props in the signature
- No `Astro.FC` — it adds nothing and historically got children wrong

## Naming

| Element | Convention |
|---|---|
| Component | `PascalCase`, file `PascalCase.astro` |
| Hook | `useCamelCase`, file matching |
| Function, variable | `camelCase` |
| Type, interface | `PascalCase` |
| Constant object | `SCREAMING_SNAKE_CASE` |
| Route folder | `kebab-case` |

## Booleans read as questions

`isLoading`, `hasActiveMembership`, `canVoidPayment`. Not `loading`, `active`,
`void` — those read as nouns or verbs and the call site becomes ambiguous.

## Comments explain why

```tsx
// BAD — restates the line
// Map clients to rows
const rows = clients.map(toRow);

// GOOD — records a decision
// Renewal extends from the expiry date, not from today: a member who pays three
// days early must not lose three days.
```

## Handle the three states

Every fetch has three outcomes and the UI needs all three: **loading, error,
empty.** A component that renders only the happy path is not finished.

An empty state says what to do next — "Aún no hay clientes. Registra el primero." —
not just "Sin resultados".

## Accessibility is not optional here

The check-in screen is used a hundred times a day, often one-handed, sometimes by
someone who is not comfortable with computers.

- Every input has a `<label>`, not just a placeholder
- Focus is visible — the accent is the focus colour, that is one of its two jobs
- Interactive elements are `<button>` and `<a>`, never a `<div>` with `onClick`
- Status never depends on colour alone
