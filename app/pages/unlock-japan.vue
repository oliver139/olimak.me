<script setup lang="ts">
import { japanVisits } from '~/data/japan-visits'

const { t } = useI18n()
const title = computed(() => t('site.menu.japan'))
// Track individual state changes without sharing mutable visit data across SSR requests.
const visits = ref({ ...japanVisits })

useHead({ title })
</script>

<template>
  <div class="w-full max-w-3xl space-y-10 pb-8 lg:px-4">
    <div class="space-y-6">
      <h1 class="font-serif text-4xl/tight text-highlighted sm:text-6xl">{{ title }}</h1>
      <p class="text-lg/relaxed text-toned">{{ $t('unlockJapan.intro') }}</p>
    </div>

    <JapanPrefectureMap :visits="visits" />

    <section class="space-y-4" aria-labelledby="places-heading">
      <h2 id="places-heading" class="font-serif text-3xl text-highlighted">{{ $t('unlockJapan.places') }}</h2>
      <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
        <li v-for="item in 3" :key="item">{{ $t('unlockJapan.placePlaceholder', { number: item }) }}</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>

</style>
