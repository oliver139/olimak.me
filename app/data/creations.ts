import type { Component } from 'vue'
import type { ImageVariant } from '@/data/images'
import { LingderIntro, MaruIntro } from '#components'
import { creationScreenshots } from '@/data/images'

export interface Creation {
  id: string
  name: string
  url: string
  logo: string
  screenshot: ImageVariant
  introduction: Component
}

export const creations: Creation[] = [
  {
    id: 'lingder',
    name: 'Lingder',
    url: 'https://lingder.olimak.dev/',
    logo: '/images/creations/lingder.svg',
    screenshot: creationScreenshots.lingder,
    introduction: LingderIntro,
  },
  {
    id: 'maru',
    name: 'Maru.re',
    url: 'https://github.com/maru-re/maru',
    logo: '/images/creations/maru.svg',
    screenshot: creationScreenshots.maru,
    introduction: MaruIntro,
  },
]
