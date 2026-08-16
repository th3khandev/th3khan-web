import { getCollection } from 'astro:content'
import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { HTML_LANG, SITE, SITE_URL } from '../consts.js'
import { byLocale, byNewest, slugFromId } from '../lib/content.js'

export async function GET(context: APIContext) {
  const posts = byNewest(byLocale(await getCollection('blog'), 'es'))

  return rss({
    title: SITE.es.title,
    description: SITE.es.description,
    // `context.site` viene de `site` en astro.config; el fallback solo
    // satisface el tipado estricto.
    site: context.site ?? SITE_URL,
    customData: `<language>${HTML_LANG.es}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${slugFromId(post.id)}/`,
    })),
  })
}
