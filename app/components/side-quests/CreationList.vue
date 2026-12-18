<script setup lang="ts">
import type { Creation } from '@/data/creations'

interface Props {
  items: readonly Creation[]
}

defineProps<Props>()
</script>

<template>
  <ul class="flex flex-wrap gap-4">
    <li v-for="product in items" :key="product.name">
      <CreationPreview :product="product" />
    </li>
  </ul>
</template>

<style scoped>

</style>
