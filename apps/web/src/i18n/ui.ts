import { DEFAULT_LOCALE, isLocale, type Locale, YEARS_EXPERIENCE } from '../consts.js'

/**
 * UI strings. Every visible string goes through here: one left loose in a
 * component and the site stops being genuinely bilingual.
 */
export const ui = {
  es: {
    'nav.home': 'Inicio',
    'nav.portfolio': 'Portafolio',
    'nav.blog': 'Blog',
    'nav.profile': 'Perfil',
    'nav.contact': 'Contacto',
    'nav.menu': 'Abrir menú',
    'nav.close': 'Cerrar menú',

    'theme.toggle': 'Cambiar tema',
    'theme.light': 'Tema claro',
    'theme.dark': 'Tema oscuro',
    'lang.label': 'Idioma',
    'a11y.skip': 'Saltar al contenido',
    'a11y.newTab': '(se abre en una pestaña nueva)',

    'home.seePortfolio': 'Ver el portafolio',
    'home.talk': 'Hablemos',
    'home.cv': 'Descargar CV',
    'portrait.alt': 'Anthony García, desarrollador full-stack',
    'home.featuredCases': 'Casos destacados',
    'home.allPortfolio': 'todo el portafolio →',
    'home.latestPosts': 'Últimas entradas',
    'home.allPosts': 'todo el blog →',
    'home.stack': 'Stack',
    'home.ctaTitle': '¿Tu equipo necesita a alguien en remoto?',
    'home.ctaBody': 'Cuéntame qué estás construyendo. Respondo en menos de 24 horas.',
    'home.ctaAction': 'Escribir',

    'filter.label': 'Filtrar',
    'filter.all': 'Todo',

    'portfolio.title': `${YEARS_EXPERIENCE} años de sistemas en producción.`,
    'portfolio.intro':
      'Buena parte del trabajo es de clientes y no puedo enseñar código ni nombres. Lo que sigue está descrito por su arquitectura y su resultado; lo publicable lleva enlace al repositorio.',
    'portfolio.cat.ai': 'Agentes e IA',
    'portfolio.cat.platforms': 'Plataformas',
    'portfolio.cat.ecommerce': 'E-commerce',
    'portfolio.cat.open-source': 'Open source',
    'portfolio.back': 'portafolio',
    'portfolio.case': 'caso',
    'portfolio.role': 'Mi rol',
    'portfolio.year': 'Año',
    'portfolio.stack': 'Stack',
    'portfolio.status': 'Estado',
    'portfolio.problem': 'El problema',
    'portfolio.decision': 'La decisión',
    'portfolio.result': 'El resultado',
    'portfolio.repo': 'Ver el repositorio →',
    'portfolio.article': 'Leer el artículo →',
    'portfolio.next': 'Siguiente caso',
    'portfolio.onThisPage': 'En esta página',

    'blog.title': 'Notas de lo que construyo y lo que se rompe.',
    'blog.intro':
      'Dos entradas al mes. Arquitecturas reales, números medidos y decisiones con su porqué. Sin tutoriales de instalación.',
    'blog.cat.agents': 'Agentes',
    'blog.cat.architecture': 'Arquitectura',
    'blog.cat.cost': 'Coste y datos',
    'blog.cat.team': 'Equipo',
    'blog.featured': 'Destacado',
    'blog.back': 'blog',
    'blog.toc': 'En esta página',
    'blog.shareLinkedin': 'Compartir en LinkedIn',
    'blog.shareX': 'Compartir en X',
    'blog.copyLink': 'Copiar enlace',
    'blog.copied': 'Enlace copiado',
    'blog.readInOther': 'Leer en inglés',
    'blog.updated': 'Actualizado el',
    'blog.subscribeTitle': 'Dos entradas al mes, cero ruido',
    'blog.subscribeBody':
      'El feed se actualiza el día que sale el artículo. Si prefieres correo, escríbeme y te aviso.',
    'blog.subscribeRss': 'Suscribirme por RSS',
    'blog.subscribeEmail': 'Avisarme por correo',
    'blog.authorBio':
      'Desarrollador full-stack. Escribo sobre lo que construyo dentro de equipos reales: arquitectura, agentes y números medidos.',

    'blog.readingTime': 'min de lectura',
    'blog.empty': 'Todavía no hay artículos publicados.',
    'projects.empty': 'Todavía no hay casos publicados.',

    'profile.meta':
      'Ocho años construyendo sistemas a medida para banca, seguros, salud, logística y retail. Experiencia, stack y CV descargable.',
    'profile.experience': 'Experiencia',
    'profile.languages': 'Idiomas',
    'profile.availability': 'Disponibilidad',
    'profile.certifications': 'Certificaciones',
    'profile.downloadCv': 'Descargar CV (PDF)',

    'contact.title': 'Cuéntame qué estás construyendo.',
    'contact.meta':
      'Ofertas de trabajo, proyectos freelance o consultas técnicas. Respondo en menos de 24 horas.',
    'contact.name': 'Nombre',
    'contact.namePlaceholder': 'Tu nombre',
    'contact.email': 'Correo',
    'contact.emailPlaceholder': 'tu@empresa.com',
    'contact.reason': 'Motivo',
    'contact.reason.job': 'Oferta de trabajo',
    'contact.reason.freelance': 'Proyecto freelance',
    'contact.reason.technical': 'Consulta técnica',
    'contact.reason.other': 'Otro',
    'contact.message': 'Mensaje',
    'contact.messagePlaceholder': 'Qué necesitas, para cuándo y con qué equipo.',
    'contact.send': 'Enviar',
    'contact.reply': 'Respondo en menos de 24 horas.',
    'contact.mailtoNote':
      'De momento el envío abre tu cliente de correo con el mensaje ya escrito. Nada se guarda en el servidor.',
    'contact.direct': 'Directo',
    'contact.whereWhen': 'Dónde y cuándo',
    'contact.whereWhenBody':
      'Trabajo en remoto con equipos de América y Europa desde 2019.',
    'contact.assistant': '¿Prefieres preguntar?',
    'contact.assistantBody':
      'El asistente de la web conocerá mis artículos, casos y perfil: responde al momento y me deja la consulta.',
    'contact.soon': 'Próximamente',

    '404.title': 'Esta página no existe',
    '404.body': 'El enlace que seguiste no lleva a ninguna parte.',
    '404.back': 'Volver al inicio',

    'footer.rights': 'Todos los derechos reservados.',
    'footer.feed': 'Feed RSS',
  },
  en: {
    'nav.home': 'Home',
    'nav.portfolio': 'Portfolio',
    'nav.blog': 'Blog',
    'nav.profile': 'Profile',
    'nav.contact': 'Contact',
    'nav.menu': 'Open menu',
    'nav.close': 'Close menu',

    'theme.toggle': 'Switch theme',
    'theme.light': 'Light theme',
    'theme.dark': 'Dark theme',
    'lang.label': 'Language',
    'a11y.skip': 'Skip to content',
    'a11y.newTab': '(opens in a new tab)',

    'home.seePortfolio': 'See the portfolio',
    'home.talk': "Let's talk",
    'home.cv': 'Download CV',
    'portrait.alt': 'Anthony García, full-stack developer',
    'home.featuredCases': 'Featured cases',
    'home.allPortfolio': 'the full portfolio →',
    'home.latestPosts': 'Latest posts',
    'home.allPosts': 'all posts →',
    'home.stack': 'Stack',
    'home.ctaTitle': 'Does your team need someone remote?',
    'home.ctaBody': "Tell me what you're building. I reply within 24 hours.",
    'home.ctaAction': 'Write to me',

    'filter.label': 'Filter',
    'filter.all': 'All',

    'portfolio.title': `${YEARS_EXPERIENCE} years of systems in production.`,
    'portfolio.intro':
      'Much of this is client work, so I cannot show code or names. What follows is described by its architecture and its outcome; whatever can be published links to the repository.',
    'portfolio.cat.ai': 'Agents & AI',
    'portfolio.cat.platforms': 'Platforms',
    'portfolio.cat.ecommerce': 'E-commerce',
    'portfolio.cat.open-source': 'Open source',
    'portfolio.back': 'portfolio',
    'portfolio.case': 'case',
    'portfolio.role': 'My role',
    'portfolio.year': 'Year',
    'portfolio.stack': 'Stack',
    'portfolio.status': 'Status',
    'portfolio.problem': 'The problem',
    'portfolio.decision': 'The decision',
    'portfolio.result': 'The outcome',
    'portfolio.repo': 'View the repository →',
    'portfolio.article': 'Read the article →',
    'portfolio.next': 'Next case',
    'portfolio.onThisPage': 'On this page',

    'blog.title': 'Notes on what I build and what breaks.',
    'blog.intro':
      'Two entries a month. Real architectures, measured numbers and decisions with their reasoning. No install tutorials.',
    'blog.cat.agents': 'Agents',
    'blog.cat.architecture': 'Architecture',
    'blog.cat.cost': 'Cost & data',
    'blog.cat.team': 'Team',
    'blog.featured': 'Featured',
    'blog.back': 'blog',
    'blog.toc': 'On this page',
    'blog.shareLinkedin': 'Share on LinkedIn',
    'blog.shareX': 'Share on X',
    'blog.copyLink': 'Copy link',
    'blog.copied': 'Link copied',
    'blog.readInOther': 'Leer en español',
    'blog.updated': 'Updated on',
    'blog.subscribeTitle': 'Two posts a month, zero noise',
    'blog.subscribeBody':
      'The feed updates the day an article ships. If you prefer email, write to me and I will let you know.',
    'blog.subscribeRss': 'Subscribe via RSS',
    'blog.subscribeEmail': 'Email me instead',
    'blog.authorBio':
      'Full-stack developer. I write about what I build inside real teams: architecture, agents and measured numbers.',

    'blog.readingTime': 'min read',
    'blog.empty': 'No articles published yet.',
    'projects.empty': 'No case studies published yet.',

    'profile.meta':
      'Eight years building custom systems for banking, insurance, healthcare, logistics and retail. Experience, stack and downloadable CV.',
    'profile.experience': 'Experience',
    'profile.languages': 'Languages',
    'profile.availability': 'Availability',
    'profile.certifications': 'Certifications',
    'profile.downloadCv': 'Download CV (PDF)',

    'contact.title': "Tell me what you're building.",
    'contact.meta':
      'Job offers, freelance projects or technical questions. I reply within 24 hours.',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'you@company.com',
    'contact.reason': 'Reason',
    'contact.reason.job': 'Job offer',
    'contact.reason.freelance': 'Freelance project',
    'contact.reason.technical': 'Technical question',
    'contact.reason.other': 'Something else',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'What you need, by when, and with what team.',
    'contact.send': 'Send',
    'contact.reply': 'I reply within 24 hours.',
    'contact.mailtoNote':
      'For now sending opens your mail client with the message already written. Nothing is stored on the server.',
    'contact.direct': 'Direct',
    'contact.whereWhen': 'Where and when',
    'contact.whereWhenBody':
      'Working remotely with teams across the Americas and Europe since 2019.',
    'contact.assistant': 'Rather ask a question?',
    'contact.assistantBody':
      'The site assistant will know my articles, cases and profile: it answers on the spot and forwards the question to me.',
    'contact.soon': 'Coming soon',

    '404.title': 'This page does not exist',
    '404.body': 'The link you followed leads nowhere.',
    '404.back': 'Back to home',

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
