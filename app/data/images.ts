export interface ImageVariant {
  src: string
  width: number
  height: number
}

export const imageModifiers = { format: 'webp', fit: 'inside' } as const

// Below lg the grid reserves 7rem for artwork. Desktop columns are about 300px.
export const coverSizes = { sm: 112, lg: 300 }
