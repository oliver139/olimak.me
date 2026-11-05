<script setup lang="ts">
const dotSize = 2 // Diameter in pixels
const dotDistance = 30 // Center-to-center spacing in pixels

const patternId = useId()
</script>

<template>
  <svg
    width="100%"
    height="100%"
    class="pointer-events-none block"
    focusable="false"
    aria-hidden="true"
  >
    <defs>
      <pattern :id="patternId" :width="dotDistance" :height="dotDistance" patternUnits="userSpaceOnUse">
        <circle :cx="dotDistance / 2" :cy="dotDistance / 2" :r="dotSize / 2" fill="var(--dot-color)" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${patternId})`" />
  </svg>
</template>

<style lang="postcss" scoped>
svg {
  --dot-color: light-dark(var(--color-neutral-300), var(--color-neutral-600));
}
</style>
