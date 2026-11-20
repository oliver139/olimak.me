<script setup lang="ts">
import sevenInchPlaceholder from '@/assets/images/vinyl/placeholders/7-inch.svg'
import tenInchPlaceholder from '@/assets/images/vinyl/placeholders/10-inch.svg'
import twelveInchPlaceholder from '@/assets/images/vinyl/placeholders/12-inch.svg'
import { vinylRecords } from '@/data/vinyl'

const covers = import.meta.glob<string>('./*.jpg', {
  base: '../../assets/images/vinyl',
  eager: true,
  import: 'default',
  query: '?url',
})
const placeholders = { 7: sevenInchPlaceholder, 10: tenInchPlaceholder, 12: twelveInchPlaceholder }
const records = vinylRecords.map(record => ({
  ...record,
  cover: covers[`./${record.id}.jpg`],
  placeholder: placeholders[record.size],
}))

const title = computed(() => $t('collections.vinyl.title'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.recipe.intro') }}</p>
    </div>

    <ul class="grid grid-col-auto-fill-100 gap-6">
      <li v-for="record in records" :key="record.id">
        <NuxtImg
          provider="none"
          :src="record.cover ?? record.placeholder"
          :placeholder="record.cover ? record.placeholder : undefined"
          width="600"
          height="600"
          alt=""
          class="mb-2 aspect-square w-full bg-white object-contain"
        />
        <p class="font-semibold">{{ record.name }}</p>
        <p>{{ record.author }}</p>
        <p class="text-sm text-muted">{{ record.year }} · {{ record.label }} · {{ record.id }}</p>
        <a v-if="record.discogsReleaseId" :href="`https://www.discogs.com/release/${record.discogsReleaseId}`" class="text-sm text-muted underline">{{ $t('collections.vinyl.discogsAttribution') }}</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
