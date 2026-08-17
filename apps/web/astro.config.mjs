// @ts-check
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import { DEFAULT_LOCALE, LOCALES, SITE_URL } from './src/consts.js'
import { rehypeScrollableTables } from './src/lib/rehype-scrollable-tables.js'

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,

  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: [...LOCALES],
    routing: {
      // Spanish lives at the root (th3khan.com/) and English under /en/.
      // Avoids a redirect hop on the URL people type and that LinkedIn links to.
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: { es: 'es-ES', en: 'en-US' },
      },
    }),
    vue(),
  ],

  // Astro downloads and self-hosts these: no third-party CDN requests in
  // production, and preload is handled for us.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Space Grotesk',
      cssVariable: '--font-sans',
      weights: [400, 500, 600, 700],
      subsets: ['latin', 'latin-ext'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: [400, 500, 700],
      subsets: ['latin', 'latin-ext'],
    },
  ],

  markdown: {
    rehypePlugins: [rehypeScrollableTables],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
