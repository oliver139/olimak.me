<script setup lang="ts">
import AboutPage from '@/pages/about.vue'

const sprites = {
  profile: 'about',
  openSource: 'terminal',
  thoughts: 'bulb',
  interests: 'coffee',
} as const
</script>

<template>
  <AboutPage>
    <template #icon="{ section }">
      <RetroSprite :icon="sprites[section]" class="order-first size-8 shrink-0" />
    </template>
  </AboutPage>
</template>

<style scoped>
</style>
