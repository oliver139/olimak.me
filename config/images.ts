import type { ImageVariant } from '../app/data/images'
import { operationsGenerator } from '@nuxt/image/runtime/providers/ipx'
import { cassetteTapes } from '../app/data/cassette'
import { coverSizes, creationScreenshots, imageModifiers } from '../app/data/images'
import { vinylRecords } from '../app/data/vinyl'

// Include images that the prerender crawler cannot see, such as closed modals.
const variants: ImageVariant[] = Object.values(creationScreenshots)
for (const [directory, items] of [
  ['vinyl', vinylRecords],
  ['cassette', cassetteTapes],
] as const) {
  for (const { id } of items) {
    for (const size of Object.values(coverSizes)) {
      variants.push({ src: `/images/${directory}/${id}.webp`, width: size, height: size })
    }
  }
}

export const imageAliases: Record<string, string> = {}
export const imageRoutes: string[] = []
for (const { src, width, height } of variants) {
  // Give static files the WebP extension so hosts serve the correct MIME type.
  imageAliases[src] = src.replace(/\.webp$/, '.jpg')
  for (const density of [1, 2]) {
    const operations = operationsGenerator({ ...imageModifiers, resize: `${width * density}x${height * density}` })
    imageRoutes.push(`/_ipx/${operations}${src}`)
  }
}
