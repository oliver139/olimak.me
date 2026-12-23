import type { NuxtHooks } from 'nuxt/schema'
import type { ImageDimensions, ImageSource } from '../app/data/images'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createImage } from '@nuxt/image/runtime'
import ipx from '@nuxt/image/runtime/providers/ipx'
import ipxStatic from '@nuxt/image/runtime/providers/ipxStatic'
import none from '@nuxt/image/runtime/providers/none'
import { imageMeta } from 'image-meta'
import { useNuxt } from 'nuxt/kit'
import { cassetteTapes } from '../app/data/cassette'
import { creations } from '../app/data/creations'
import { getImageVariants, resolveImage } from '../app/data/images'
import { vinylRecords } from '../app/data/vinyl'

export function discoverImages(root = fileURLToPath(new URL('../public/images/', import.meta.url))) {
  const sources: ImageSource[] = []
  const aliases: Record<string, string> = {}
  const screenshots: Record<string, ImageDimensions> = {}
  const missing: string[] = []

  for (const [directory, items] of [
    ['vinyl', vinylRecords],
    ['cassette', cassetteTapes],
    ['creations', creations],
  ] as const) {
    const pattern = directory === 'creations'
      ? /^(.+)-screenshot\.jpe?g$/i
      : /^(.+)\.jpe?g$/i
    const ids = new Set<string>()
    const files = readdirSync(join(root, directory), { withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => entry.name)
      .sort()
    for (const file of files) {
      const id = pattern.exec(file)?.[1]
      if (!id) {
        continue
      }

      const path = `/images/${directory}/${file}`
      let dimensions: ImageDimensions
      try {
        const { type, width, height } = imageMeta(readFileSync(join(root, directory, file)))
        if (type !== 'jpg' || !(width > 0 && height > 0)) {
          throw new Error('Expected a JPEG with positive dimensions')
        }
        dimensions = { width, height }
      } catch (cause) {
        throw new Error(`Invalid source image: ${path}`, { cause })
      }

      const source: ImageSource = directory === 'creations'
        ? { directory, id, dimensions }
        : { directory, id }
      const { src } = getImageVariants(source)
      if (aliases[src]) {
        throw new Error(`Duplicate image alias ${src} for ${aliases[src]} and ${path}`)
      }

      aliases[src] = path
      sources.push(source)
      ids.add(id)
      if (directory === 'creations') {
        screenshots[id] = dimensions
      }
    }

    const suffix = directory === 'creations'
      ? '-screenshot'
      : ''
    for (const { id } of items) {
      if (!ids.has(id)) {
        missing.push(`/images/${directory}/${id}${suffix}.jpg`)
      }
    }
  }

  if (missing.length) {
    throw new Error(`Missing referenced images: ${missing.join(', ')}`)
  }

  return { aliases, screenshots, sources }
}

export const { aliases: imageAliases, screenshots: creationScreenshots, sources } = discoverImages()

// Use the same URL generator as useImage(), including for content hidden from the crawler.
export const imageHooks: Pick<NuxtHooks, 'prerender:routes'> = {
  'prerender:routes': function ({ routes }) {
    const { app, runtimeConfig } = useNuxt().options
    const providers = {
      ipx: { setup: ipx, defaults: {} },
      ipxStatic: { setup: ipxStatic, defaults: {} },
      none: {
        setup: () => ({ getImage: none().getImage }),
        defaults: {},
      },
    }
    const img = createImage({
      provider: 'ipxStatic',
      providers,
      nuxt: {
        baseURL: app.baseURL,
        createError: error => new Error(error.message),
      },
      runtimeConfig,
      alias: imageAliases,
      domains: [],
      presets: {},
      screens: {},
      densities: [],
      format: [],
    })

    for (const source of sources) {
      for (const url of resolveImage(img, source).urls) {
        routes.add(url)
      }
    }
  },
}
