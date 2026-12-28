// eslint-disable antfu/reasonable-newline

import process from 'node:process'
import Markdown from 'unplugin-vue-markdown/vite'
import { fontRouteRules, fonts } from './config/fonts'
import { creationScreenshots, imageAliases, imageHooks } from './config/images'

const markdownPages = /\/app\/pages\/.*\.md(?:$|\?)/

function faviconLinks(path: string, scheme: 'light' | 'dark') {
  const media = `(prefers-color-scheme: ${scheme})`
  return [
    {
      rel: 'icon',
      type: 'image/png',
      href: `${path}-96x96.png`,
      sizes: '96x96',
      media,
    },
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: `${path}.svg`,
      media,
    },
    { rel: 'shortcut icon', href: `${path}.ico`, media },
  ]
}

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n',
    '@vueuse/nuxt',
  ],

  $production: {
    nitro: {
      prerender: { failOnError: true },
      cloudflare: {
        pages: {
          routes: {
            exclude: ['/_ipx/*'],
          },
        },
      },
    },
    hooks: imageHooks,
    image: { provider: 'ipxStatic' },
  },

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
        ...faviconLinks('/favicon', 'light'),
        ...faviconLinks('/favicon-dark', 'dark'),
      ],
      meta: [
        { name: 'theme-color', content: '#000000' },

        { property: 'og:url', content: process.env.SITE_URL },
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

  ui: {
    experimental: {
      componentDetection: true,
    },
  },

  appConfig: { creationScreenshots },

  extensions: ['.md'],

  routeRules: fontRouteRules,

  experimental: {
    viewTransition: false,
  },

  compatibilityDate: '2025-07-15',

  vite: {
    vue: {
      include: [/\.vue$/, markdownPages],
    },
    plugins: [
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

  fonts,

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
      },
      {
        code: 'zh',
        name: '繁體中文',
        file: 'zh.json',
        language: 'zh-Hant',
      },
      {
        code: 'ja',
        name: '日本語',
        file: 'ja.json',
        language: 'ja',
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
    clientBundle: {
      icons: [
        'bxl:bluesky',
        'bxl:github',
        'bxl:twitter-x',
        'iconoir:fast-arrow-left',
        'iconoir:github',
        'iconoir:sound-high',
        'iconoir:sound-off',
        'iconoir:translate',
        'iconoir:xmark',
        'ph:envelope-light',
      ],
    },
    customCollections: [
      { prefix: 'custom', dir: './public/icons/custom' },
      { prefix: 'coffee150', dir: './public/icons/coffee/1.5px' },
      { prefix: 'coffee175', dir: './public/icons/coffee/1.75px' },
    ],
  },

  image: {
    alias: imageAliases,
    none: {},
  },
})
