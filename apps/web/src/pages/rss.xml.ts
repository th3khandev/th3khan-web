import { getCollection } from 'astro:content'
import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { HTML_LANG, SITE, SITE_URL } from '../consts.js'
import { route } from '../i18n/routes.js'
import { byLocale, byNewest, slugFromId } from '../lib/content.js'

export async function GET(context: APIContext) {
  const posts = byNewest(byLocale(await getCollection('blog'), 'es'))

  return rss({
    title: SITE.es.title,
    description: SITE.es.description,
    // `context.site` comes from `site` in astro.config; the fallback only
    // satisfies the strict typing.
    site: context.site ?? SITE_URL,
    customData: `<language>${HTML_LANG.es}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      // Built from the route map, never hand-written: a feed link that 404s
      // is invisible here and only shows up in somebody else's reader.
      link: `${route('writing', 'es')}${slugFromId(post.id)}/`,
    })),
  })
}
