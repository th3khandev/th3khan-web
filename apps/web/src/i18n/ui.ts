import { DEFAULT_LOCALE, isLocale, type Locale } from '../consts.js'

/**
 * UI strings. Every visible string goes through here: one left loose in a
 * component and the site stops being genuinely bilingual.
 */
export const ui = {
  es: {
    'nav.home': 'Inicio',
    'nav.work': 'Trabajo',
    'nav.writing': 'Escritos',
    'nav.profile': 'Perfil',
    'nav.contact': 'Contacto',
    'nav.menu': 'Abrir menú',
    'nav.close': 'Cerrar menú',

    'theme.toggle': 'Cambiar tema',
    'theme.light': 'Tema claro',
    'theme.dark': 'Tema oscuro',
    'lang.label': 'Idioma',

    'home.seeWork': 'Ver el trabajo',
    'home.talk': 'Hablemos',
    'home.cv': 'Descargar CV',
    'home.selectedWork': 'Trabajo seleccionado',
    'home.allWork': 'todo el trabajo →',
    'home.recentWriting': 'Escritos recientes',
    'home.allWriting': 'todos los escritos →',
    'home.stack': 'Stack',
    'home.ctaTitle': '¿Un equipo que necesita a alguien senior y remoto?',
    'home.ctaBody': 'Cuéntame qué estás construyendo. Respondo en menos de 24 horas.',
    'home.ctaAction': 'Escribir',

    'blog.readingTime': 'min de lectura',
    'blog.empty': 'Todavía no hay artículos publicados.',
    'projects.empty': 'Todavía no hay casos publicados.',

    '404.title': 'Esta página no existe',
    '404.body': 'El enlace que seguiste no lleva a ninguna parte.',
    '404.back': 'Volver al inicio',

    'footer.built': 'Hecho con Astro. Sin rastreadores.',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.feed': 'Feed RSS',
  },
  en: {
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.writing': 'Writing',
    'nav.profile': 'Profile',
    'nav.contact': 'Contact',
    'nav.menu': 'Open menu',
    'nav.close': 'Close menu',

    'theme.toggle': 'Switch theme',
    'theme.light': 'Light theme',
    'theme.dark': 'Dark theme',
    'lang.label': 'Language',

    'home.seeWork': 'See the work',
    'home.talk': "Let's talk",
    'home.cv': 'Download CV',
    'home.selectedWork': 'Selected work',
    'home.allWork': 'all work →',
    'home.recentWriting': 'Recent writing',
    'home.allWriting': 'all writing →',
    'home.stack': 'Stack',
    'home.ctaTitle': 'A team that needs someone senior and remote?',
    'home.ctaBody': "Tell me what you're building. I reply within 24 hours.",
    'home.ctaAction': 'Write to me',

    'blog.readingTime': 'min read',
    'blog.empty': 'No articles published yet.',
    'projects.empty': 'No case studies published yet.',

    '404.title': 'This page does not exist',
    '404.body': 'The link you followed leads nowhere.',
    '404.back': 'Back to home',

    'footer.built': 'Built with Astro. No trackers.',
    'footer.rights': 'All rights reserved.',
    'footer.feed': 'RSS feed',
  },
} as const satisfies Record<Locale, Record<string, string>>

export type UIKey = keyof (typeof ui)['es']

/** Locale from the URL. `/en/blog` → `en`, `/blog` → `es`. */
export function getLocaleFromUrl(url: URL): Locale {
  const segment = url.pathname.split('/')[1]
  return segment && isLocale(segment) ? segment : DEFAULT_LOCALE
}

/** Translator bound to a locale: `const t = useTranslations(locale)`. */
export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    return ui[locale][key] ?? ui[DEFAULT_LOCALE][key]
  }
}

/** The other locale, for the switcher. */
export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es')
