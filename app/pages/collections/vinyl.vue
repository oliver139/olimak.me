<script setup lang="ts">
import { vinylRecords } from '@/data/vinyl'

const title = computed(() => $t('collections.vinyl.title'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.recipe.intro') }}</p>
    </div>

    <ul class="grid grid-col-auto-fill-100">
      <li v-for="record in vinylRecords" :key="record.id">
        <p class="font-semibold">{{ record.name }}</p>
        <p>{{ record.author }}</p>
        <p class="text-sm text-muted">{{ record.year }} · {{ record.label }} · {{ record.id }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
