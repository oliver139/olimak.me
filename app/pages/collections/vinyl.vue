<script setup lang="ts">
import DummyVinyl from '@/components/DummyVinyl.vue'
import { resolveImage } from '@/data/images'
import { vinylRecords } from '@/data/vinyl'

const title = computed(() => $t('collections.vinyl.title'))
const loadedCovers = ref(new Set<string>())
const img = useImage()
const records = vinylRecords.map(record => ({
  ...record,
  cover: resolveImage(img, { directory: 'vinyl', id: record.id }).attrs,
}))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.vinyl.intro') }}</p>
    </div>

    <ul class="grid gap-6 md:grid-cols-2 lg:grid-col-auto-fill-60 lg:gap-8">
      <!-- <ul class="grid grid-cols-2 gap-6"> -->
      <li v-for="(record, index) in records" :key="record.id">
        <a :href="`https://www.discogs.com/release/${record.discogsReleaseId}`" target="_blank" class="group grid content-start gap-4 max-lg:grid-cols-[7rem_auto]">
          <div class="relative aspect-square w-full">
            <DummyVinyl v-if="!loadedCovers.has(record.id)" :size="record.size" class="absolute inset-0 size-full p-2 lg:p-8" aria-hidden="true" />
            <!-- Capture early loads during page transitions. NuxtImg replays loads on hydration. -->
            <NuxtImg
              v-bind="record.cover"
              :alt="`Cover of ${record.name}`"
              :loading="index < 6 ? 'eager' : 'lazy'"
              decoding="async"
              class="relative size-full object-contain"
              :class="loadedCovers.has(record.id) ? 'bg-white' : 'opacity-0'"
              @load.capture="loadedCovers.add(record.id)"
              @load="loadedCovers.add(record.id)"
              @error="loadedCovers.delete(record.id)"
            />
          </div>

          <div>
            <p class="text-lg font-semibold group-hover:underline">{{ record.name }}</p>
            <p>{{ record.author }}</p>
            <p class="text-sm">{{ record.id }}</p>
            <p class="text-sm text-muted">{{ record.size }}" · {{ record.year }} · {{ record.label }}</p>
            <!-- Data provided by Discogs. -->
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
