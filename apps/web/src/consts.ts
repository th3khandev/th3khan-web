/**
 * Site constants. Single source for SEO, feeds, sitemap and metadata.
 * Also imported from astro.config.mjs, so it must not depend on anything
 * from `astro:*`.
 */

export const SITE_URL = 'https://th3khan.dev'

/**
 * The blog ships dark. The content collection, the components and the route
 * files all stay in place: turning this back on is this line plus renaming
 * `src/pages/_blog` and `src/pages/_rss.xml.ts` back without the underscore.
 * Astro does not route anything under an underscore, which is what actually
 * keeps the articles off the sitemap and out of the build.
 */
export const BLOG_ENABLED = false

export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'es'

export const AUTHOR = {
  name: 'Anthony García',
  fullName: 'Anthony Deyvis Garcia Mendez',
  handle: 'th3khan',
  email: 'anthony@th3khan.dev',
  location: 'Aragua, VE',
  timezone: 'UTC−4',
  github: 'https://github.com/th3khandev',
  linkedin: 'https://www.linkedin.com/in/th3khandev/',
  cv: '/cv-anthony-garcia.pdf',
} as const

/**
 * Year of the first professional role. The experience figure shown on the
 * home page and the profile is derived from it, so it changes in one place.
 *
 * Verified 2026-09-01 against the mail archive: correspondence from the
 * dacomdesign account runs from September 2017. LinkedIn only starts in 2019
 * because the earlier role was never listed there.
 */
export const CAREER_START_YEAR = 2017

export const YEARS_EXPERIENCE = new Date().getFullYear() - CAREER_START_YEAR

/** BCP-47 language tag per locale, for `<html lang>` and feeds. */
export const HTML_LANG: Record<Locale, string> = {
  es: 'es-ES',
  en: 'en-US',
}

export const SITE: Record<Locale, { title: string; description: string }> = {
  es: {
    title: 'Anthony García — th3khan',
    description:
      'Pongo agentes de IA a trabajar dentro de equipos de desarrollo reales: con gates, trazabilidad y costes medidos, no con demos.',
  },
  en: {
    title: 'Anthony García — th3khan',
    description:
      'I put AI agents to work inside real engineering teams — with gates, traceability and measured cost, not demos.',
  },
}

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value)
