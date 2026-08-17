import { getCollection } from 'astro:content'
import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { HTML_LANG, SITE, SITE_URL } from '../../consts.js'
import { route } from '../../i18n/routes.js'
import { byLocale, byNewest, slugFromId } from '../../lib/content.js'

export async function GET(context: APIContext) {
  const posts = byNewest(byLocale(await getCollection('blog'), 'en'))

  return rss({
    title: SITE.en.title,
    description: SITE.en.description,
    site: context.site ?? SITE_URL,
    customData: `<language>${HTML_LANG.en}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `${route('writing', 'en')}${slugFromId(post.id)}/`,
    })),
  })
}
