<script setup lang="ts">
import { collections } from '@/retro/directory'

const { t } = useI18n()
useHead({
  title: t('site.menu.collections'),
})
</script>

<template>
  <div class="space-y-6">
    <h1>{{ $t('site.menu.collections') }}</h1>
    <p>{{ $t('collections.intro') }}</p>
    <ul class="grid gap-4 sm:grid-cols-3">
      <li v-for="item in collections" :key="item.to">
        <NuxtLinkLocale
          :to="item.to"
          class="
            retro-button flex items-center justify-center gap-3
            p-3
            sm:flex-col sm:py-6
          "
        >
          <RetroSprite :icon="item.icon" class="size-12 sm:size-20" />
          <span class="grow sm:grow-0">{{ $t(item.label) }}</span>
          <span class="retro-count">{{ String(item.count).padStart(3, '0') }}</span>
        </NuxtLinkLocale>
      </li>
    </ul>
  </div>
</template>

<style scoped>
</style>
