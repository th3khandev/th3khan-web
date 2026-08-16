// @ts-check
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import { DEFAULT_LOCALE, LOCALES, SITE_URL } from './src/consts.js'

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,

  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: [...LOCALES],
    routing: {
      // El español vive en la raíz (th3khan.com/) y el inglés bajo /en/.
      // Evita el salto de redirección en la URL que la gente teclea y que
      // está enlazada desde LinkedIn.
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

  // Astro descarga y auto-aloja estas fuentes: sin peticiones a un CDN de
  // terceros en producción y con preload automático.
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
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
