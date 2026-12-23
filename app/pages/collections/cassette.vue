<script setup lang="ts">
import { cassetteTapes } from '@/data/cassette'
import { coverSizes, imageModifiers } from '@/data/images'

const title = computed(() => $t('collections.cassette.title'))
const loadedCovers = ref(new Set<string>())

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
      <li v-for="(tape, index) in cassetteTapes" :key="tape.id">
        <a
          :href="`https://www.discogs.com/release/${tape.discogsReleaseId}`"
          target="_blank"
          class="
            group grid w-full content-start gap-4
            max-lg:grid-cols-[7rem_auto]
          "
        >
          <div class="relative aspect-square w-full">
            <div v-if="!loadedCovers.has(tape.id)" class="absolute inset-0 p-8" aria-hidden="true">
              <UIcon name="i-ph-cassette-tape-thin" class="block size-full" />
            </div>
            <!-- Capture early loads during page transitions. NuxtImg replays loads on hydration. -->
            <NuxtImg
              v-bind="imageModifiers"
              :src="`/images/cassette/${tape.id}.webp`"
              :alt="`Cover of ${tape.name}`"
              width="600"
              height="600"
              :sizes="coverSizes"
              :loading="index < 6 ? 'eager' : 'lazy'"
              decoding="async"
              class="relative size-full object-contain"
              :class="loadedCovers.has(tape.id) ? 'bg-white' : 'opacity-0'"
              @load.capture="loadedCovers.add(tape.id)"
              @load="loadedCovers.add(tape.id)"
              @error="loadedCovers.delete(tape.id)"
            />
          </div>

          <div>
            <p class="text-lg font-semibold group-hover:underline">{{ tape.name }}</p>
            <p>{{ tape.author }}</p>
            <p class="text-sm">{{ tape.id }}</p>
            <p class="text-sm text-muted">{{ tape.year }} · {{ tape.label }}</p>
            <!-- Data provided by Discogs. -->
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
