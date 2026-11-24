<script setup lang="ts">
import DummyVinyl from '@/components/DummyVinyl.vue'
import { cassetteTapes } from '@/data/casette'

const title = computed(() => $t('collections.cassette.title'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.cassette.intro') }}</p>
    </div>

    <ul class="grid gap-6 md:grid-cols-2 lg:grid-col-auto-fill-60 lg:gap-8">
      <!-- <ul class="grid grid-cols-2 gap-6"> -->
      <li v-for="tape in cassetteTapes" :key="tape.id">
        <a
          :href="`https://www.discogs.com/release/${tape.discogsReleaseId}`"
          target="_blank"
          class="
            group grid w-full content-start gap-4
            max-lg:grid-cols-[7rem_auto]
          "
        >
          <NuxtImg
            v-slot="{ src, isLoaded, imgAttrs }"
            :src="`/images/cassette/${tape.id}.jpg`"
            :alt="`Cover of ${tape.name}`"
            width="600"
            height="600"
            custom
            class="aspect-square w-full bg-white object-contain"
          >
            <img
              v-if="isLoaded "
              v-bind="imgAttrs"
              :src="src"
            >
            <div v-else class="aspect-square w-full p-8">
              <UIcon name="i-ph-cassette-tape-thin" class="block size-full" />
            </div>
          </NuxtImg>

          <div>
            <p class="text-lg font-semibold group-hover:underline">{{ tape.name }}</p>
            <p>{{ tape.author }}</p>
            <p class="text-sm">{{ tape.id }}</p>
            <p class="text-sm text-muted">{{ tape.year }} · {{ tape.label }}</p>
            <!-- {{ $t('collections.vinyl.discogsAttribution') }} -->
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
