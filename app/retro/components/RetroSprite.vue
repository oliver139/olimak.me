<script setup lang="ts">
import { spriteSheets } from '@/retro/sprites'

interface Props {
  icon: keyof typeof spriteSheets
}

defineProps<Props>()
</script>

<template>
  <svg viewBox="0 0 32 32" shape-rendering="crispEdges" focusable="false" aria-hidden="true">
    <use :href="`${spriteSheets[icon]}#${icon}`" />
  </svg>
</template>

<style scoped>
</style>
