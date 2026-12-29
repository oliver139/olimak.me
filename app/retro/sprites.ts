import quests from '@/retro/art/quests.svg?url&no-inline'
import recipes from '@/retro/art/recipes.svg?url&no-inline'
import shared from '@/retro/art/sprites.svg?url&no-inline'
import tools from '@/retro/art/use.svg?url&no-inline'

export const spriteSheets = {
  home: shared,
  about: shared,
  terminal: shared,
  bulb: shared,
  quests: shared,
  use: shared,
  vinyl: shared,
  japan: shared,
  coffee: shared,
  cassette: shared,
  rocket: shared,
  'time-machine': shared,
  saturn: shared,
  github: shared,
  bluesky: shared,
  twitter: shared,
  mail: shared,
  star: shared,

  'pr-open': quests,
  'pr-draft': quests,
  'pr-merged': quests,
  'pr-closed': quests,
  external: quests,
  'window-close': quests,

  tricolate: recipes,
  aeropress: recipes,
  icicle: recipes,
  v60: recipes,
  kalita: recipes,
  grinder: recipes,
  beans: recipes,
  percent: recipes,
  hourglass: recipes,

  gamepad: tools,
  teapot: tools,
  code: tools,
  globe: tools,
  palette: tools,
  folder: tools,
  mac: tools,
}
