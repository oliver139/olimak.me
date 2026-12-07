<script setup lang="ts">
import DummyVinyl from '@/components/DummyVinyl.vue'
import { vinylRecords } from '@/data/vinyl'

const title = computed(() => $t('collections.vinyl.title'))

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
      <li v-for="record in vinylRecords" :key="record.id">
        <a :href="`https://www.discogs.com/release/${record.discogsReleaseId}`" target="_blank" class="group grid content-start gap-4 max-lg:grid-cols-[7rem_auto]">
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
              v-show="isLoaded"
              v-bind="imgAttrs"
              :src="src"
            >
            <DummyVinyl v-if="!isLoaded" :size="record.size" class="aspect-square w-100 max-w-full p-2 lg:p-8" />
          </NuxtImg>

          <div>
            <p class="text-lg font-semibold group-hover:underline">{{ record.name }}</p>
            <p>{{ record.author }}</p>
            <p class="text-sm">{{ record.id }}</p>
            <p class="text-sm text-muted">{{ record.size }}" · {{ record.year }} · {{ record.label }}</p>
            <!-- {{ $t('collections.vinyl.discogsAttribution') }} -->
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
