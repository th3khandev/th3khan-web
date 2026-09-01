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
      // Spanish lives at the root (th3khan.dev/) and English under /en/.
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

  /**
   * `hardening.md` asks for an explicit allow-list, never a `*` to silence an
   * error. Astro hashes the inline scripts it emits — the pre-paint theme
   * script and the JSON-LD block — so `script-src` needs no `unsafe-inline`.
   *
   * `frame-ancestors` cannot be expressed in the meta tag Astro writes, so it
   * lives with the rest of the header-only rules in `public/_headers`.
   *
   * The build warns that Shiki colours tokens with inline styles, which this
   * policy blocks. Nothing published today has a fenced code block, so nothing
   * is broken — but the blog articles do. Re-enabling BLOG_ENABLED means
   * checking a code block renders before shipping it.
   */
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        // The contact form falls back to a mailto action without JavaScript.
        "form-action 'self' mailto:",
        "object-src 'none'",
      ],
      /**
       * `script-src` is Astro's to write: it appends a hash per inline script,
       * which is why it refuses the directive in the list above. Resources
       * declared here are merged with those hashes.
       *
       * Cloudflare Web Analytics is added deliberately and for this host only,
       * which is what hardening.md asks when an external origin is genuinely
       * needed. It is cookieless, and its beacon posts back to /cdn-cgi/rum on
       * our own origin, so `connect-src` stays `'self'`.
       */
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com'],
      },
    },
  },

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
