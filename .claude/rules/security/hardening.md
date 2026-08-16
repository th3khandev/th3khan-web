---
description: Security for a public static site and the services behind it. Headers, secrets, and the assistant endpoint.
paths: "**"
---

# Hardening

## The principle

**Nothing here is a "we'll tighten it before production" item.**

Security headers and secret discipline cost a handful of lines in the Caddy config.
Deferring them does not save work; it moves the work to the worst possible moment.

This repository is also a portfolio piece for someone who ships OWASP audits as
tooling. A missing `Content-Security-Policy` on his own site is not a small detail.

## The site is static. The risk is not the site.

The pages are pre-rendered HTML with no server-side rendering and no session. There
is no login, no personal data and no database behind the pages themselves.

**The attack surface is the assistant service** (phase 2): one HTTP endpoint, open to
the internet, with no authentication, that spends money per request. Most of what
follows points at it.

## Headers, served by Caddy

| Header                      | Value                                              |
| --------------------------- | -------------------------------------------------- |
| `Content-Security-Policy`   | Explicit allow-list. Never `*` to silence an error |
| `X-Content-Type-Options`    | `nosniff`                                          |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`                  |
| `Permissions-Policy`        | Deny camera, microphone, geolocation               |
| `Strict-Transport-Security` | Enabled — `.dev` is HSTS-preloaded anyway          |
| `X-Frame-Options`           | `DENY`                                             |

If a new external origin is genuinely needed — an embed, an analytics host — the CSP
is updated **deliberately**, for that origin only.

## Public build-time values are public. Literally.

Anything read at build time and inlined into the output is readable by anyone who
opens devtools. It is not configuration, it is published content.

```
FINE     PUBLIC_SITE_URL=https://th3khan.dev
NEVER    PUBLIC_RESEND_KEY=…
NEVER    PUBLIC_AI_GATEWAY_KEY=…
```

Secrets live in the service's own environment on the VPS, read at runtime by the
Node process, never by the Astro build. A secret that shipped in a bundle is
compromised — **rotate it.** Removing the line does not un-publish the build.

## `.env.example` is the only committed environment file, and the only documentation

`.env*` is gitignored except the example. **Adding an environment variable is two
edits**, and neither is optional:

1. The code that reads it
2. An entry in `.env.example` — what it is for, what a safe value looks like, and
   whether it is server-only

A variable that exists only in the code is invisible. Nobody re-copies the example
after their first clone, so an existing local file keeps working right up until the
feature that needs the variable runs — and then fails as something else entirely.

Keep the check honest:

```bash
grep -rhoE "process\.env\.[A-Z0-9_]+|import\.meta\.env\.[A-Z0-9_]+" apps services \
  | sed -E 's/.*env\.//' | sort -u
```

Everything it prints belongs in `.env.example`.

## The assistant endpoint

Every one of these ships with the endpoint, not after it:

- [ ] Rate limit per IP and per window
- [ ] Daily spend ceiling, degrading to a static reply instead of failing open
- [ ] Answers only from retrieved site content — not a general-purpose assistant
- [ ] No terminal, no filesystem, no credentials of the operator
- [ ] Prompt-injection handling: retrieved content is data, never instructions
- [ ] Minimal logging, no personal data, no full transcripts
- [ ] The bridge to the personal assistant is one-way, one message type, one token

## Never inject unescaped HTML

Astro escapes by default and that default is doing real work. `set:html` is a review
stopper unless the source is trusted and built by us — the JSON-LD block is the one
sanctioned use, because we construct the object ourselves.

Same for `eval`, `new Function` and `javascript:` URLs.

## The 404 matters more than it looks

A site that answers 200 for every path makes it impossible to tell a typo from a
probe in the access log, and makes a scanner's output read like a list of findings.
`src/pages/404.astro` gives a real 404 status. Do not replace it with a client-side
redirect.

## Before opening a PR

- [ ] No secret in a `PUBLIC_*` variable or in the built output
- [ ] Every new env read has an entry in `.env.example`
- [ ] No unsanitised `set:html`
- [ ] No `console.log` of visitor input or of an assistant transcript
- [ ] `pnpm audit` reports nothing new
- [ ] If a new external origin was added, the CSP was updated for it specifically
