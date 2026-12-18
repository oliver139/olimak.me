import type { Component } from 'vue'
import { LingderIntro, MaruIntro } from '#components'

export interface Creation {
  id: string
  name: string
  url: string
  logo: string
  screenshot: string
  introduction: Component
}

export const creations: Creation[] = [
  {
    id: 'lingder',
    name: 'Lingder',
    url: 'https://lingder.olimak.dev/',
    logo: '/images/creations/lingder.svg',
    screenshot: '/images/creations/lingder-screenshot.jpg',
    introduction: LingderIntro,
  },
  {
    id: 'maru',
    name: 'Maru.re',
    url: 'https://github.com/maru-re/maru',
    logo: '/images/creations/maru.svg',
    screenshot: '/images/creations/maru-screenshot.jpg',
    introduction: MaruIntro,
  },
]
