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
    'a11y.skip': 'Saltar al contenido',

    'home.seeWork': 'Ver el trabajo',
    'home.talk': 'Hablemos',
    'home.cv': 'Descargar CV',
    'portrait.alt': 'Anthony García, desarrollador full-stack',
    'home.selectedWork': 'Trabajo seleccionado',
    'home.allWork': 'todo el trabajo →',
    'home.recentWriting': 'Escritos recientes',
    'home.allWriting': 'todos los escritos →',
    'home.stack': 'Stack',
    'home.ctaTitle': '¿Tu equipo necesita a alguien en remoto?',
    'home.ctaBody': 'Cuéntame qué estás construyendo. Respondo en menos de 24 horas.',
    'home.ctaAction': 'Escribir',

    'filter.label': 'Filtrar',
    'filter.all': 'Todo',

    'work.title': 'Ocho años de sistemas en producción.',
    'work.intro':
      'Buena parte del trabajo es de clientes y no puedo enseñar código ni nombres. Lo que sigue está descrito por su arquitectura y su resultado; lo publicable lleva enlace al repositorio.',
    'work.cat.ai': 'Agentes e IA',
    'work.cat.platforms': 'Plataformas',
    'work.cat.ecommerce': 'E-commerce',
    'work.cat.open-source': 'Open source',
    'work.back': 'trabajo',
    'work.case': 'caso',
    'work.role': 'Mi rol',
    'work.year': 'Año',
    'work.stack': 'Stack',
    'work.status': 'Estado',
    'work.problem': 'El problema',
    'work.decision': 'La decisión',
    'work.result': 'El resultado',
    'work.repo': 'Ver el repositorio →',
    'work.article': 'Leer el artículo →',
    'work.next': 'Siguiente caso',

    'writing.title': 'Notas de lo que construyo y lo que se rompe.',
    'writing.intro':
      'Dos entradas al mes. Arquitecturas reales, números medidos y decisiones con su porqué. Sin tutoriales de instalación.',
    'writing.cat.agents': 'Agentes',
    'writing.cat.architecture': 'Arquitectura',
    'writing.cat.cost': 'Coste y datos',
    'writing.cat.team': 'Equipo',
    'writing.featured': 'Destacado',
    'writing.back': 'escritos',
    'writing.toc': 'En esta página',
    'writing.shareLinkedin': 'Compartir en LinkedIn',
    'writing.shareX': 'Compartir en X',
    'writing.copyLink': 'Copiar enlace',
    'writing.copied': 'Enlace copiado',
    'writing.readInOther': 'Leer en inglés',
    'writing.updated': 'Actualizado el',
    'writing.subscribeTitle': 'Dos escritos al mes, cero ruido',
    'writing.subscribeBody':
      'El feed se actualiza el día que sale el artículo. Si prefieres correo, escríbeme y te aviso.',
    'writing.subscribeRss': 'Suscribirme por RSS',
    'writing.subscribeEmail': 'Avisarme por correo',
    'writing.authorBio':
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
    'a11y.skip': 'Skip to content',

    'home.seeWork': 'See the work',
    'home.talk': "Let's talk",
    'home.cv': 'Download CV',
    'portrait.alt': 'Anthony García, full-stack developer',
    'home.selectedWork': 'Selected work',
    'home.allWork': 'all work →',
    'home.recentWriting': 'Recent writing',
    'home.allWriting': 'all writing →',
    'home.stack': 'Stack',
    'home.ctaTitle': 'Does your team need someone remote?',
    'home.ctaBody': "Tell me what you're building. I reply within 24 hours.",
    'home.ctaAction': 'Write to me',

    'filter.label': 'Filter',
    'filter.all': 'All',

    'work.title': 'Eight years of systems in production.',
    'work.intro':
      'Much of this is client work, so I cannot show code or names. What follows is described by its architecture and its outcome; whatever can be published links to the repository.',
    'work.cat.ai': 'Agents & AI',
    'work.cat.platforms': 'Platforms',
    'work.cat.ecommerce': 'E-commerce',
    'work.cat.open-source': 'Open source',
    'work.back': 'work',
    'work.case': 'case',
    'work.role': 'My role',
    'work.year': 'Year',
    'work.stack': 'Stack',
    'work.status': 'Status',
    'work.problem': 'The problem',
    'work.decision': 'The decision',
    'work.result': 'The outcome',
    'work.repo': 'View the repository →',
    'work.article': 'Read the article →',
    'work.next': 'Next case',

    'writing.title': 'Notes on what I build and what breaks.',
    'writing.intro':
      'Two entries a month. Real architectures, measured numbers and decisions with their reasoning. No install tutorials.',
    'writing.cat.agents': 'Agents',
    'writing.cat.architecture': 'Architecture',
    'writing.cat.cost': 'Cost & data',
    'writing.cat.team': 'Team',
    'writing.featured': 'Featured',
    'writing.back': 'writing',
    'writing.toc': 'On this page',
    'writing.shareLinkedin': 'Share on LinkedIn',
    'writing.shareX': 'Share on X',
    'writing.copyLink': 'Copy link',
    'writing.copied': 'Link copied',
    'writing.readInOther': 'Leer en español',
    'writing.updated': 'Updated on',
    'writing.subscribeTitle': 'Two pieces a month, zero noise',
    'writing.subscribeBody':
      'The feed updates the day an article ships. If you prefer email, write to me and I will let you know.',
    'writing.subscribeRss': 'Subscribe via RSS',
    'writing.subscribeEmail': 'Email me instead',
    'writing.authorBio':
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
