<script setup lang="ts">
import RecipesPage from '@/pages/collections/recipes.vue'

const brewers = {
  Tricolate: 'tricolate',
  AeroPress: 'aeropress',
  Icicle: 'icicle',
  V60: 'v60',
  Kalita: 'kalita',
} as const

const measurements = {
  coffeeBeans: 'beans',
  output: 'coffee',
  ratio: 'percent',
  expectedTime: 'hourglass',
} as const
</script>

<template>
  <RecipesPage>
    <template #brewer="{ icon }">
      <RetroSprite :icon="brewers[icon]" class="size-16 shrink-0" />
    </template>
    <template #grinder>
      <RetroSprite icon="grinder" class="size-12" :title="$t('collections.coffee.grinderTitle')" />
    </template>
    <template #measurement="{ metric }">
      <RetroSprite :icon="measurements[metric]" class="mx-auto mb-2 size-8" />
    </template>
  </RecipesPage>
</template>

<style scoped>
</style>
