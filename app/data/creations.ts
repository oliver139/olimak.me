export const creations = [
  {
    id: 'lingder',
    name: 'Lingder',
    url: 'https://lingder.olimak.dev/',
    logo: '/images/creations/lingder.svg',
  },
  {
    id: 'maru',
    name: 'Maru.re',
    url: 'https://github.com/maru-re/maru',
    logo: '/images/creations/maru.svg',
  },
] as const

export type Creation = typeof creations[number]
