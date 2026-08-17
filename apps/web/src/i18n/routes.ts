import { DEFAULT_LOCALE, type Locale } from '../consts.js'

/**
 * Routes are translated: `/portafolio` in Spanish, `/en/portfolio` in English.
 * An English URL carrying a Spanish slug gives away that the site is not
 * really bilingual, just translated on the surface. `blog` is the exception:
 * the word is the same in both languages, so it stays as it is.
 */
export const ROUTES = {
  home: { es: '', en: '' },
  portfolio: { es: 'portafolio', en: 'portfolio' },
  blog: { es: 'blog', en: 'blog' },
  profile: { es: 'perfil', en: 'profile' },
  contact: { es: 'contacto', en: 'contact' },
} as const satisfies Record<string, Record<Locale, string>>

export type RouteKey = keyof typeof ROUTES

/** Absolute in-site URL for a route and a locale. */
export function route(key: RouteKey, locale: Locale): string {
  const slug = ROUTES[key][locale]
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`
  return slug ? `${prefix}/${slug}/` : `${prefix}/`
}

/**
 * The same section in the other locale, for the language switcher.
 *
 * It matches on the first segment, so an article with no counterpart lands on
 * the blog index of the other language rather than on its home page. That
 * is the closest honest answer to "read this in English" when the English
 * version does not exist.
 */
export function translatedRoute(pathname: string, target: Locale): string | undefined {
  const clean = pathname.replace(/^\/(en)\//, '/').replace(/^\/|\/$/g, '')
  const section = clean.split('/')[0] ?? ''
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) =>
    Object.values(ROUTES[k]).includes(section as never),
  )
  return key ? route(key, target) : undefined
}
