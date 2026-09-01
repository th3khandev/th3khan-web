import { type Locale, YEARS_EXPERIENCE } from '../consts.js'

/**
 * Home page content. It lives here rather than inside the pages so both
 * locale versions share exactly the same shape and neither falls behind
 * when edited.
 */

export interface Stat {
  label: string
  value: string
  /** Renders the number in amber. Only one per row. */
  highlight?: boolean
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface HomeContent {
  eyebrow: string
  /** Layer 1: the positioning, what sets him apart. */
  headline: string
  /** Layer 2: the broad scope, what reassures. */
  subhead: string
  stats: Stat[]
  stack: StackGroup[]
}

const stack = (labels: [string, string, string, string]): StackGroup[] => [
  {
    label: labels[0],
    items: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'C#'],
  },
  {
    label: labels[1],
    items: ['Laravel', 'Vue 3', 'Nuxt', '.NET', 'React', 'Next'],
  },
  {
    label: labels[2],
    items: ['MySQL', 'PostgreSQL', 'SQL Server', 'GraphQL'],
  },
  {
    label: labels[3],
    items: ['Docker', 'Git', 'CI/CD', 'MCP', 'Servidores de agentes'],
  },
]

export const HOME: Record<Locale, HomeContent> = {
  es: {
    eyebrow: `Desarrollador full-stack · ${YEARS_EXPERIENCE} años · Remoto`,
    headline: 'Pongo agentes de IA a trabajar dentro de equipos de desarrollo reales.',
    subhead: `Con gates que bloquean, trazabilidad de quién escribió qué y coste por tarea medido. Y antes de eso, ${YEARS_EXPERIENCE} años construyendo los sistemas que las empresas usan todos los días: banca, seguros, salud, logística y retail.`,
    stats: [
      { label: 'Experiencia', value: `${YEARS_EXPERIENCE} años` },
      { label: 'Equipos remotos en', value: '4 países' },
      { label: 'Agentes en producción', value: '5', highlight: true },
      { label: 'Skills internas publicadas', value: '21' },
    ],
    stack: stack(['Lenguajes', 'Frameworks', 'Datos', 'Infra y agentes']),
  },
  en: {
    eyebrow: `Full-stack developer · ${YEARS_EXPERIENCE} years · Remote`,
    headline: 'I put AI agents to work inside real engineering teams.',
    subhead: `With gates that block, traceability of who wrote what, and measured cost per task. And before that, ${YEARS_EXPERIENCE} years building the systems companies use every day: banking, insurance, healthcare, logistics and retail.`,
    stats: [
      { label: 'Experience', value: `${YEARS_EXPERIENCE} years` },
      { label: 'Remote teams across', value: '4 countries' },
      { label: 'Agents in production', value: '5', highlight: true },
      { label: 'Internal skills shipped', value: '21' },
    ],
    stack: stack(['Languages', 'Frameworks', 'Data', 'Infra & agents']),
  },
}
