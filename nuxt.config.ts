// eslint-disable antfu/reasonable-newline

import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'
import Markdown from 'unplugin-vue-markdown/vite'

const markdownPages = /\/app\/pages\/.*\.md(?:$|\?)/

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/ui',
    // '@nuxt/content',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  components: {
    dirs: [
      {
        path: '~/components',
        pathPrefix: false,
      },
    ],
    transform: {
      include: [markdownPages],
    },
  },

  imports: {
    transform: {
      include: [markdownPages],
    },
  },

  devtools: { enabled: true },

  app: {
    head: {
      title: process.env.SITE_NAME,
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-96x96.png',
          sizes: '96x96',
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
      ],
      meta: [
        { name: 'description', content: process.env.SITE_DESC },
        { name: 'theme-color', content: '#000000' },

        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: process.env.SITE_NAME },
        { name: 'twitter:description', content: process.env.SITE_DESC },
        { name: 'twitter:image', content: process.env.SITE_IMG },

        { property: 'og:title', content: process.env.SITE_NAME },
        { property: 'og:description', content: process.env.SITE_DESC },
        { property: 'og:url', content: process.env.SITE_DESC },
        { property: 'og:image', content: process.env.SITE_IMG },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en' },
        { property: 'og:locale:alternate', content: 'zh_Hant' },

        // { name: 'google-site-verification', content: '5UJ8VLRDcavzYwC8vUH5A6ThrTitSIFeI16JkSoXDa4' },
      ],
    },
  },

  css: [
    '@/assets/css/main.css',
  ],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
  },

  extensions: ['.md'],

  experimental: {
    viewTransition: false,
  },

  compatibilityDate: '2025-07-15',

  vite: {
    vue: {
      include: [/\.vue$/, markdownPages],
    },
    plugins: [
      tailwindcss(),
      Markdown({
        include: markdownPages,
        wrapperComponent: 'MarkdownPage',
        wrapperDiv: false,
        markdownOptions: {
          linkify: true,
          typographer: false,
        },
        markdownSetup(md) {
          const siteUrl = URL.parse(process.env.SITE_URL ?? '')
          md.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
            const link = tokens[index]!
            const href = link.attrGet('href') ?? ''
            const isWebLink = /^(?:https?:)?\/\//i.test(href)
            if (isWebLink && (!siteUrl || URL.parse(href, siteUrl)?.origin !== siteUrl.origin)) {
              link.attrSet('target', '_blank')
              link.attrJoin('rel', 'noopener noreferrer')
            }
            return renderer.renderToken(tokens, index, options, env)
          }
        },
        headEnabled: false,
        exportFrontmatter: false,
        exposeFrontmatter: false,
        exposeExcerpt: false,
      }),
    ],
  },

  eslint: {
    config: {
      standalone: false,
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },

  fonts: {
    defaults: {
      weights: [300, 400, 500, 600, 700],
      styles: ['normal', 'italic'],
    },
    priority: ['fontsource', 'bunny', 'google'],
    families: [
      { name: 'Metropolis' },
      { name: 'Fira Code' },
      { name: 'Newsreader' },
      // Nuxt only auto-detects the first font in each stack.
      { name: 'Unifont', global: true, preload: false },
      {
        name: 'Source Han Serif VF',
        global: true,
        preload: false,
        // Fontsource lists the full CJK variable font under Japanese.
        subsets: ['japanese'],
        weights: ['250 900'],
      },
    ],
  },

  i18n: {
    restructureDir: 'app/i18n',
    strategy: 'prefix',
    defaultLocale: 'en',

    locales: [
      {
        code: 'en',
        name: 'English',
        file: 'en.json',
        language: 'en',
        nuxtUiCode: 'en',
      },
      {
        code: 'zh',
        name: '繁體中文',
        file: 'zh.json',
        language: 'zh-Hant',
        nuxtUiCode: 'zh_tw',
      },
      {
        code: 'ja',
        name: '日本語',
        file: 'ja.json',
        language: 'ja',
        nuxtUiCode: 'ja',
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'no prefix',
      fallbackLocale: 'en',
    },
    baseUrl: process.env.SITE_URL,
  },

  icon: {
    customCollections: [
      { prefix: 'coffee150', dir: './public/icons/coffee/1.5px' },
      { prefix: 'coffee175', dir: './public/icons/coffee/1.75px' },
    ],
  },

  image: {
    none: {},
  },
})
