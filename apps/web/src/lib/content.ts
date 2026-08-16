import type { CollectionEntry } from 'astro:content'
import { isLocale, type Locale } from '../consts.js'

type Entry = CollectionEntry<'blog'> | CollectionEntry<'projects'>

/**
 * The locale comes from the file's folder: `es/my-article` → `es`.
 * This convention is what the whole bilingual routing rests on.
 */
export function localeFromId(id: string): Locale {
  const segment = id.split('/')[0]
  if (!segment || !isLocale(segment)) {
    throw new Error(`Content "${id}" is not inside a locale folder (es/ or en/).`)
  }
  return segment
}

/** The slug without the locale prefix: `es/my-article` → `my-article`. */
export function slugFromId(id: string): string {
  return id.split('/').slice(1).join('/')
}

/** Entries for one locale, drafts excluded. */
export function byLocale<T extends Entry>(entries: T[], locale: Locale): T[] {
  return entries.filter((e) => !e.data.draft && localeFromId(e.id) === locale)
}

/** Sorts articles newest first. */
export function byNewest(entries: CollectionEntry<'blog'>[]) {
  return [...entries].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}

/**
 * Finds the counterpart in the other locale through `translationKey`.
 * Returns `undefined` when it does not exist, and then no hreflang is
 * emitted: declaring an alternate language that 404s is worse than not
 * declaring one at all.
 */
export function findTranslation<T extends Entry>(
  entries: T[],
  translationKey: string,
  locale: Locale,
): T | undefined {
  return entries.find(
    (e) => e.data.translationKey === translationKey && localeFromId(e.id) === locale,
  )
}
