import { HTML_LANG, type Locale } from '../consts.js'

/**
 * Formats a publication date.
 *
 * Always in UTC, and that is the whole point of this file. A frontmatter date
 * of `2026-08-14` parses as midnight UTC; formatted in the build machine's
 * timezone — UTC−4 here — it renders as the 13th. The article would be dated
 * one day earlier than the day it shipped, on every page that shows it.
 */
export function formatDate(
  date: Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions,
): string {
  return date.toLocaleDateString(HTML_LANG[locale], { ...options, timeZone: 'UTC' })
}
