<script setup lang="ts">
import { sections } from '@/retro/directory'

interface Props {
  home?: boolean
}

const props = defineProps<Props>()
const links = computed(() => props.home
  ? sections.slice(1)
  : sections)
</script>

<template>
  <nav :aria-label="$t('retro.navigation')">
    <ul class="flex flex-wrap justify-center gap-2">
      <li v-for="item in links" :key="item.to" class="w-[30%] sm:w-auto sm:flex-1">
        <NuxtLinkLocale
          :to="item.to"
          class="
            retro-button flex h-full flex-col items-center
            justify-center gap-1 px-1 text-center text-sm
            sm:text-base
          "
          :class="home ? 'py-2 sm:py-2.5' : 'py-1'"
          active-class="retro-active"
        >
          <RetroSprite :icon="item.icon" :class="home ? 'size-9 sm:size-11' : 'size-6'" />
          <span>{{ $t(item.label) }}</span>
        </NuxtLinkLocale>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
</style>
