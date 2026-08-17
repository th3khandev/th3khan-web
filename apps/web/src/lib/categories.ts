/**
 * Categories are keys, never labels: the visible wording lives in
 * `src/i18n/ui.ts` under `portfolio.cat.*` and `blog.cat.*`, so the same entry
 * filters identically in both locales.
 *
 * Adding one here without adding its label there is a type error, which is
 * the point.
 */

export const PROJECT_CATEGORIES = ['ai', 'platforms', 'ecommerce', 'open-source'] as const
export const POST_CATEGORIES = ['agents', 'architecture', 'cost', 'team'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]
export type PostCategory = (typeof POST_CATEGORIES)[number]
