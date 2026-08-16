import { DEFAULT_LOCALE, type Locale } from '../consts.js'

/**
 * Routes are translated: `/trabajo` in Spanish, `/en/work` in English.
 * An English URL carrying a Spanish slug gives away that the site is not
 * really bilingual, just translated on the surface.
 */
export const ROUTES = {
  home: { es: '', en: '' },
  work: { es: 'trabajo', en: 'work' },
  writing: { es: 'escritos', en: 'writing' },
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
 * The same route in the other locale, for the switcher and for hreflang.
 * Returns `undefined` when the current path is not in the map.
 */
export function translatedRoute(pathname: string, target: Locale): string | undefined {
  const clean = pathname.replace(/^\/(en)\//, '/').replace(/^\/|\/$/g, '')
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) =>
    Object.values(ROUTES[k]).includes(clean as never),
  )
  return key ? route(key, target) : undefined
}
