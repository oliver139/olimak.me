<script setup lang="ts">
import DummyVinyl from '@/components/DummyVinyl.vue'
import { vinylRecords } from '@/data/vinyl'

const covers = import.meta.glob<string>('./*.jpg', {
  base: '../../assets/images/vinyl',
  eager: true,
  import: 'default',
  query: '?url',
})
// const placeholders = { 7: sevenInchPlaceholder, 10: tenInchPlaceholder, 12: twelveInchPlaceholder }
const records = vinylRecords.map(record => ({
  ...record,
  cover: covers[`./${record.id}.jpg`],
  // placeholder: placeholders[record.size],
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

    <ul class="grid gap-8 md:grid-cols-2 lg:grid-col-auto-fill-65">
      <!-- <ul class="grid grid-cols-2 gap-6"> -->
      <li v-for="record in records" :key="record.id" class="grid content-start gap-4 max-lg:grid-cols-[7rem_auto]">
        <NuxtImg
          v-slot="{ src, isLoaded, imgAttrs }"
          :src="`/images/vinyl/${record.id}.jpg`"
          :alt="`Cover of ${record.name}`"
          width="600"
          height="600"
          custom
          class="aspect-square w-full bg-white object-contain"
        >
          <img
            v-if="isLoaded"
            v-bind="imgAttrs"
            :src="src"
          >
          <DummyVinyl v-else :size="record.size" class="aspect-square w-100 max-w-full p-2 lg:p-8" />
        </NuxtImg>

        <div>
          <p class="font-semibold">{{ record.name }}</p>
          <p>{{ record.author }}</p>
          <p class="text-sm">{{ record.id }}</p>
          <p class="text-sm text-muted">{{ record.size }}" · {{ record.year }} · {{ record.label }}</p>
          <a v-if="record.discogsReleaseId" :href="`https://www.discogs.com/release/${record.discogsReleaseId}`" class="text-sm text-muted underline" target="_blank">{{ $t('collections.vinyl.discogsAttribution') }}</a>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
