import type { Locale } from '../consts.js'

/**
 * Profile page content. Same reasoning as `home.ts`: both locales share one
 * shape, so a paragraph added in Spanish is a compile error until English
 * catches up.
 *
 * The source is the CV in `public/cv-anthony-garcia.pdf`. When the PDF
 * changes, this file changes with it — they are the same document in two
 * formats and a reader will notice if they disagree.
 */

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  place: string
  summary: string
  stack?: string[]
}

export interface ProfileContent {
  /** Line under the name: what he does, where, how. */
  tagline: string
  bio: string[]
  languages: string
  availability: string
  certifications: string[]
  experience: ExperienceEntry[]
}

export const PROFILE: Record<Locale, ProfileContent> = {
  es: {
    tagline: 'Desarrollador full-stack · Aragua, Venezuela · Remoto',
    bio: [
      'Empecé en 2017 dando soporte a sitios corporativos y terminé liderando el desarrollo de sistemas a medida para banca, seguros, salud, logística y retail. Por el camino trabajé en remoto con equipos de Venezuela, Colombia, Perú y España.',
      'Lo que me interesa es la parte aburrida y decisiva: que una regla se cumpla siempre, que un despliegue sea repetible, que un equipo entero trabaje igual sin depender de que cada uno se acuerde. Desde 2024 eso incluye meter agentes de IA en el flujo del equipo, con gates, trazabilidad y coste medido.',
      'Formado como Técnico en Informática en la UPTA Federico Brito Figueroa.',
    ],
    languages: 'Español nativo · Inglés técnico',
    availability: 'Remoto · UTC−4',
    certifications: ['Laravel', 'Vue.js profesional', 'Python intermedio'],
    experience: [
      {
        company: 'KeyCore International',
        role: 'Desarrollador full-stack',
        period: 'Jul 2021 — Actualidad',
        place: 'Caracas, Venezuela',
        summary:
          'Lidero el desarrollo de aplicaciones a medida —CRMs, inventarios, gestión documental— para clientes de banca, seguros, salud, transporte y retail: arquitectura, revisión de código y planificación de sprints. Introduje asistencia de IA en el flujo del equipo: validación automática de pull requests, plantillas de trabajo compartidas y auditorías de seguridad como paso del pipeline. Diseño y opero una integración propia que conecta las herramientas internas con asistentes de IA, usada a diario.',
        stack: ['.NET', 'Vue 3', 'TypeScript', 'Laravel', 'Docker', 'MCP'],
      },
      {
        company: 'Freelance',
        role: 'Desarrollador full-stack',
        period: 'Nov 2024 — Abr 2025',
        place: 'Perú',
        summary:
          'Tienda online completa y su backoffice: React y Next.js en el frontend, Laravel en la API. Integración con el CRM del cliente para sincronizar productos, categorías, precios y stock por sucursal, y dos pasarelas de pago.',
        stack: ['Next.js', 'Laravel', 'MySQL'],
      },
      {
        company: 'Estudio Alfa',
        role: 'Desarrollador backend Laravel',
        period: 'Feb 2023 — Jul 2023',
        place: 'España',
        summary:
          'APIs REST para una tienda de vinos con pasarela de pago y para una red social, más un sistema administrativo de gestión aduanera integrado con una API externa del cliente.',
        stack: ['Laravel', 'MySQL'],
      },
      {
        company: 'Freelance',
        role: 'Desarrollador full-stack',
        period: 'Oct 2020 — Feb 2023',
        place: 'Perú',
        summary:
          'Gestión administrativa e inventario para una empresa textil, del ingreso de telas al consumo por prenda. Sistema de nómina con múltiples tipos de empleado, tarifas por hora hombre y variables por proyecto, con GraphQL entre módulos.',
        stack: ['Laravel', 'GraphQL', 'Vue'],
      },
      {
        company: '2web.us',
        role: 'Desarrollador full-stack',
        period: 'Mar 2019 — Feb 2023',
        place: 'Colombia',
        summary:
          'Sistemas de control de visitantes para centros residenciales, sitios y plugins a medida en WordPress, y una tienda WooCommerce integrada con Laravel y Vue.js con pasarela de pago.',
        stack: ['PHP', 'WordPress', 'Vue'],
      },
      {
        company: 'Dacom Design',
        role: 'Desarrollador junior',
        period: 'Sep 2017 — Nov 2018',
        place: 'Aragua, Venezuela',
        summary:
          'Desarrollo y mantenimiento de sitios corporativos en WordPress, y soporte de páginas construidas sobre distintos CMS y HTML puro.',
      },
    ],
  },
  en: {
    tagline: 'Full-stack developer · Aragua, Venezuela · Remote',
    bio: [
      'I started in 2017 supporting corporate websites and ended up leading development of custom systems for banking, insurance, healthcare, logistics and retail. Along the way I worked remotely with teams in Venezuela, Colombia, Peru and Spain.',
      'What interests me is the boring, decisive part: that a rule holds every time, that a deployment is repeatable, that a whole team works the same way without depending on everyone remembering. Since 2024 that includes putting AI agents inside the team workflow, with gates, traceability and measured cost.',
      'Trained as a computing technician (TSU, a three-year higher technical degree) at UPTA Federico Brito Figueroa.',
    ],
    languages: 'Native Spanish · Technical English',
    availability: 'Remote · UTC−4',
    certifications: ['Laravel', 'Professional Vue.js', 'Intermediate Python'],
    experience: [
      {
        company: 'KeyCore International',
        role: 'Full-stack developer',
        period: 'Jul 2021 — Present',
        place: 'Caracas, Venezuela',
        summary:
          'I lead development of custom applications — CRMs, inventory, document management — for clients in banking, insurance, healthcare, transport and retail: architecture, code review and sprint planning. I introduced AI assistance into the team workflow: automated pull request validation, shared work templates and security audits as a pipeline step. I design and operate an in-house integration connecting internal tooling to AI assistants, used daily.',
        stack: ['.NET', 'Vue 3', 'TypeScript', 'Laravel', 'Docker', 'MCP'],
      },
      {
        company: 'Freelance',
        role: 'Full-stack developer',
        period: 'Nov 2024 — Apr 2025',
        place: 'Peru',
        summary:
          'A complete online store and its backoffice: React and Next.js on the front end, Laravel on the API. Integration with the client CRM to sync products, categories, prices and per-branch stock, plus two payment gateways.',
        stack: ['Next.js', 'Laravel', 'MySQL'],
      },
      {
        company: 'Estudio Alfa',
        role: 'Laravel backend developer',
        period: 'Feb 2023 — Jul 2023',
        place: 'Spain',
        summary:
          'REST APIs for a wine store with a payment gateway and for a social network, plus a customs management back office integrated with an external client API.',
        stack: ['Laravel', 'MySQL'],
      },
      {
        company: 'Freelance',
        role: 'Full-stack developer',
        period: 'Oct 2020 — Feb 2023',
        place: 'Peru',
        summary:
          'Administration and inventory for a textile company, from fabric intake through consumption per garment. Payroll system with multiple employee types, man-hour rates and per-project variables, with GraphQL between modules.',
        stack: ['Laravel', 'GraphQL', 'Vue'],
      },
      {
        company: '2web.us',
        role: 'Full-stack developer',
        period: 'Mar 2019 — Feb 2023',
        place: 'Colombia',
        summary:
          'Visitor control systems for residential complexes, custom WordPress sites and plugins, and a WooCommerce store integrated with Laravel and Vue.js with a payment gateway.',
        stack: ['PHP', 'WordPress', 'Vue'],
      },
      {
        company: 'Dacom Design',
        role: 'Junior developer',
        period: 'Sep 2017 — Nov 2018',
        place: 'Aragua, Venezuela',
        summary:
          'Development and maintenance of corporate WordPress sites, and support for pages built on assorted CMSs and plain HTML.',
      },
    ],
  },
}
