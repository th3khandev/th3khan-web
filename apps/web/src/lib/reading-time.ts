/** Words per minute for technical prose read on a screen. */
const WORDS_PER_MINUTE = 210

/**
 * Reading time from the raw markdown body.
 *
 * Fenced code is dropped before counting: nobody reads a diff at prose
 * speed, and leaving it in turns a short article with one long snippet
 * into a fake fifteen-minute read.
 */
export function readingTime(body: string | undefined): number {
  if (!body) return 1
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^[#>\-*|]+/gm, ' ')
  const words = prose.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
