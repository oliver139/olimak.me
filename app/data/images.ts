import type { Img } from '@nuxt/image'

export interface ImageDimensions {
  width: number
  height: number
}

export type ImageSource
  = | { directory: 'vinyl' | 'cassette', id: string }
    | { directory: 'creations', id: string, dimensions: ImageDimensions }

// The grid reserves 7rem below lg. Desktop columns are about 300px.
const coverPreset = {
  format: 'webp',
  fit: 'inside',
  mobile: {
    width: 112,
    densities: [1, 2, 3],
  },
  desktop: {
    width: 300,
    densities: [1, 2],
  },
} as const

const screenshotPreset = {
  format: 'webp',
  fit: 'inside',
  width: 416,
  densities: [1, 2],
} as const

export function getImageVariants(source: ImageSource) {
  if (source.directory === 'creations') {
    const { format, fit, width, densities } = screenshotPreset
    const height = Math.round(width * source.dimensions.height / source.dimensions.width)

    return {
      src: `/images/creations/${source.id}-screenshot.${format}`,
      format,
      fit,
      width,
      height,
      sizes: undefined,
      candidates: densities.map(density => ({
        width: width * density,
        height: height * density,
        descriptor: `${density}x`,
      })),
    }
  }

  const { format, fit, mobile, desktop } = coverPreset
  const widths = new Set([mobile, desktop].flatMap(slot => slot.densities.map(density => slot.width * density)))
  const size = Math.max(...widths)

  return {
    src: `/images/${source.directory}/${source.id}.${format}`,
    format,
    fit,
    width: size,
    height: size,
    sizes: { sm: mobile.width, lg: desktop.width },
    candidates: [...widths].sort((a, b) => a - b).map(width => ({
      width,
      height: width,
      descriptor: `${width}w`,
    })),
  }
}

export function resolveImage(img: Img, source: ImageSource) {
  const { src, format, fit, width, height, sizes, candidates } = getImageVariants(source)
  const urls = candidates.map(candidate => img(src, {
    format,
    fit,
    width: candidate.width,
    height: candidate.height,
  }))

  return {
    urls,
    // The URLs are already transformed. NuxtImg still manages sizes, hydration and load events.
    attrs: {
      provider: 'none' as const,
      src: sizes
        ? urls.at(-1)
        : urls[0],
      srcset: candidates.map((candidate, index) => `${urls[index]} ${candidate.descriptor}`).join(', '),
      width,
      height,
      sizes,
    },
  }
}
