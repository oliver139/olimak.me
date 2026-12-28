import { cassetteTapes } from '@/data/cassette'
import { coffeeRecipes } from '@/data/recipes'
import { vinylRecords } from '@/data/vinyl'

export const sections = [
  { icon: 'home', label: 'site.menu.home', to: '/' },
  { icon: 'about', label: 'site.menu.about', to: '/about' },
  { icon: 'quests', label: 'site.menu.sideQuests', to: '/side-quests' },
  { icon: 'use', label: 'site.menu.use', to: '/use' },
  { icon: 'vinyl', label: 'site.menu.collections', to: '/collections' },
  { icon: 'japan', label: 'site.menu.japan', to: '/unlock-japan' },
] as const

export const collections = [
  {
    icon: 'vinyl',
    label: 'collections.vinyl.title',
    to: '/collections/vinyl',
    count: vinylRecords.length,
  },
  {
    icon: 'cassette',
    label: 'collections.cassette.title',
    to: '/collections/cassette',
    count: cassetteTapes.length,
  },
  {
    icon: 'coffee',
    label: 'collections.recipe.title',
    to: '/collections/recipes',
    count: coffeeRecipes.length,
  },
] as const
