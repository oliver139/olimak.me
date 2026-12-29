<script setup lang="ts">
import UsePage from '@/pages/use.vue'

const sprites = {
  device: 'use',
  gaming: 'gamepad',
  coffee: 'coffee',
  music: 'cassette',
  tea: 'teapot',
  coding: 'code',
  browser: 'globe',
  design: 'palette',
  cli: 'terminal',
  starter: 'folder',
  productivity: 'mac',
} as const
</script>

<template>
  <UsePage>
    <template #icon="{ section }">
      <RetroSprite :icon="sprites[section]" class="size-8 shrink-0" />
    </template>
  </UsePage>
</template>

<style scoped>
</style>
