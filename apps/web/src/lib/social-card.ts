import { getImage } from 'astro:assets'
import type { ImageMetadata } from 'astro'

/** What the crawlers crop to. 1200×630 is 1.91:1, the OG reference size. */
const CARD_WIDTH = 1200
const CARD_HEIGHT = 630

/**
 * Derives a social card from an entry's cover.
 *
 * Two reasons this is not just the cover's own URL: crawlers crop to 1.91:1 and
 * would cut a 16:9 image wherever they liked, and several of them — X among
 * them — still do not render webp, which is what `astro:assets` ships to
 * browsers. JPEG is the format every scraper reads.
 *
 * Returns `undefined` when there is no cover, so the caller falls through to
 * the site's default card.
 */
export async function socialCard(
  cover: { src: ImageMetadata; alt: string } | undefined,
): Promise<string | undefined> {
  if (!cover) return undefined

  const card = await getImage({
    src: cover.src,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    format: 'jpeg',
    fit: 'cover',
  })

  return card.src
}
