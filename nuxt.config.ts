// eslint-disable antfu/reasonable-newline

import process from 'node:process'
import Markdown from 'unplugin-vue-markdown/vite'
import { fontRouteRules, fonts } from './config/fonts'
import { creationScreenshots, imageAliases, imageHooks } from './config/images'
import { retroHooks } from './config/retro'

const markdownPages = /\/app\/pages\/.*\.md(?:$|\?)/
const retro = process.env.SITE_EDITION === '90s'
const retroUrl = 'https://90s.olimak.me'
const baseUrl = retro ? retroUrl : process.env.SITE_URL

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
    ...retro
      ? []
      : ['@nuxt/fonts'],
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/ui',
    ...retro
      ? []
      : ['@nuxtjs/color-mode'],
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
      ...retro
        ? [
            { path: '~/retro/components', pathPrefix: false },
          ]
        : [],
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

  devtools: { enabled: !retro },

  app: {
    head: {
      title: process.env.SITE_NAME,
      ...retro && {
        htmlAttrs: { class: 'dark' },
      },
      link: [
        ...faviconLinks(retro ? '/images/retro/favicon-light' : '/favicon', 'light'),
        ...faviconLinks(retro ? '/images/retro/favicon' : '/favicon-dark', 'dark'),
      ],
      meta: [
        {
          name: 'theme-color',
          content: retro ? '#000033' : '#000000',
        },

        { property: 'og:url', content: baseUrl },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en' },
        ...retro
          ? []
          : [
              { property: 'og:locale:alternate', content: 'zh_Hant' },
            ],

        // { name: 'google-site-verification', content: '5UJ8VLRDcavzYwC8vUH5A6ThrTitSIFeI16JkSoXDa4' },
      ],
    },
  },

  css: [
    retro ? '@/retro/theme.css' : '@/assets/css/main.css',
  ],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
  },

  ui: {
    colorMode: !retro,
    fonts: !retro,
    experimental: {
      componentDetection: true,
    },
  },

  appConfig: { creationScreenshots, retroUrl },

  dir: {
    layouts: retro ? 'retro/layouts' : 'layouts',
  },

  buildDir: retro ? '.cache/nuxt-90s' : '.nuxt',

  extensions: ['.md'],

  routeRules: retro
    ? {}
    : fontRouteRules,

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
          const siteUrl = URL.parse(baseUrl ?? '')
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

  hooks: retro
    ? retroHooks
    : {},

  eslint: {
    config: {
      standalone: false,
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },

  fonts: retro ? undefined : fonts,

  i18n: {
    restructureDir: 'app/i18n',
    strategy: retro ? 'no_prefix' : 'prefix',
    defaultLocale: 'en',

    locales: retro
      ? [
          {
            code: 'en',
            language: 'en',
            name: 'English',
            files: ['en.json', 'retro/en.json'],
          },
        ]
      : [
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
    detectBrowserLanguage: retro
      ? false
      : {
          useCookie: true,
          cookieKey: 'i18n_redirected',
          redirectOn: 'no prefix',
          fallbackLocale: 'en',
        },
    baseUrl,
  },

  icon: {
    clientBundle: {
      icons: [
        'bxl:bluesky',
        'bxl:github',
        'bxl:twitter-x',
        'custom:retro-pc-thin',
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
