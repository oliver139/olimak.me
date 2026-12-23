import type { ModuleOptions } from '@nuxt/fonts'
import type { NuxtConfig } from 'nuxt/schema'
import ja from '../app/i18n/locales/ja.json' with { type: 'json' }
import zh from '../app/i18n/locales/zh.json' with { type: 'json' }

// Keep these keys in sync with the serif and mono headings. Stripping ASCII
// leaves Latin text to Newsreader and Fira Code and removes {name} from the hero.
const locales = ['zh', 'ja'] as const
const messages = { zh, ja }
const serifGlyphs = { zh: '', ja: '' }
const monoTitles: string[] = []

for (const locale of locales) {
  const { about, collections, error, home, sideQuests, site, use } = messages[locale]
  serifGlyphs[locale] = [
    home.hero.title,
    site.title,
    about.greeting,
    site.menu.use,
    site.menu.sideQuests,
    sideQuests.creation,
    sideQuests.pullRequest,
    site.menu.collections,
    collections.vinyl.title,
    collections.cassette.title,
    collections.recipe.title,
    collections.coffee.title,
    site.menu.japan,
    site.menu.blog,
    site.credits,
  ].join('').replace(/\p{ASCII}/gu, '')

  monoTitles.push(
    about.profile.title,
    about.openSource.title,
    about.thoughts.title,
    about.interests.title,
    use.hardware.device.title,
    use.hardware.gaming.title,
    use.hardware.coffee.title,
    use.hardware.music.title,
    use.hardware.tea.title,
    use.development.coding.title,
    use.development.browser.title,
    use.development.design.title,
    use.development.cli.title,
    use.development.starter.title,
    use.development.productivity.title,
    site.bgm.creditTitle,
    site.discogs.creditTitle,
    error.notFound,
    error.generic,
  )
}

// Nuxt Fonts combines entries with the same name. Give the subset its own
// family so the complete font is still available for unexpected characters.
const unifont = {
  // Fontsource's "latin" file contains the full Unifont character set.
  src: 'https://cdn.jsdelivr.net/fontsource/fonts/unifont@5.3.1/latin-400-normal.woff2',
  global: true,
  weight: 400,
}

export const fonts = {
  priority: ['fontsource', 'bunny', 'google'],
  families: [
    {
      name: 'Metropolis',
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      preload: {
        styles: ['normal'],
        weights: [400],
      },
    },
    {
      name: 'Fira Code',
      weights: [400, 500],
      styles: ['normal'],
    },
    {
      name: 'Newsreader',
      weights: [400],
      styles: ['normal'],
      preload: {
        subsets: ['latin'],
        styles: ['normal'],
        weights: [400],
      },
    },
    // Nuxt only auto-detects the first font in each stack.
    {
      name: 'Noto Serif HK',
      provider: 'google',
      global: true,
      subsets: ['chinese-hongkong'],
      weights: [400],
      styles: ['normal'],
      glyphs: serifGlyphs.zh,
    },
    {
      name: 'Noto Serif JP',
      provider: 'google',
      global: true,
      subsets: ['japanese'],
      weights: [400],
      styles: ['normal'],
      glyphs: serifGlyphs.ja,
    },
    {
      ...unifont,
      name: 'Unifont Headings',
      glyphs: monoTitles.join('').replace(/\p{ASCII}/gu, ''),
    },
    { ...unifont, name: 'Unifont', preload: false },
  ],
} satisfies ModuleOptions

export const fontRouteRules: NonNullable<NuxtConfig['routeRules']> = {
  '/zh/**': {
    fonts: {
      preload: { 'Noto Serif HK': true },
    },
  },
  '/ja/**': {
    fonts: {
      preload: { 'Noto Serif JP': true },
    },
  },
}

for (const page of ['about', 'use', 'credits']) {
  fontRouteRules[`/*/${page}`] = {
    fonts: {
      preload: {
        'Fira Code': {
          subsets: ['latin'],
          styles: ['normal'],
          weights: [500],
        },
      },
    },
  }
  for (const locale of locales) {
    fontRouteRules[`/${locale}/${page}`] = {
      fonts: {
        preload: { 'Unifont Headings': true },
      },
    }
  }
}
