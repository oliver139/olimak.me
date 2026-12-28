<script setup lang="ts">
import { collections } from '@/retro/directory'
</script>

<template>
  <div class="text-center">
    <RetroTitle />
    <div
      class="
        retro-bevel mx-auto mt-3 max-w-175 bg-[#b7b7c8]
        p-1
      "
    >
      <div class="relative border-2 border-[#21183e]">
        <NuxtImg
          src="/images/retro/harbour.webp"
          provider="none"
          width="1512"
          height="504"
          class="block w-full"
          fetchpriority="high"
          :alt="$t('retro.desk')"
        />
        <RetroLogo
          screen
          class="
            absolute top-[45.5%] left-[49.6%] h-[22%] -translate-1/2
            drop-shadow-[0_0_5px_#3bffff]
          "
        />
      </div>
    </div>
    <p
      class="
        mx-auto mt-4 mb-5 text-lg/snug font-bold
        text-balance
        sm:text-xl
      "
    >
      <NuxtLinkLocale class="retro-link" to="/about">{{ $t('site.title') }}</NuxtLinkLocale>
      <span aria-hidden="true"> — </span>
      {{ $t('retro.intro') }}
    </p>
    <div class="retro-rule mb-5" />
    <RetroNav home />
    <ul
      class="
        my-5 flex flex-wrap items-center justify-center
        gap-x-7 gap-y-2 text-base font-bold
        sm:text-lg
      "
      :aria-label="$t('site.menu.collections')"
    >
      <li v-for="item in collections" :key="item.to">
        <NuxtLinkLocale :to="item.to" class="inline-flex items-center gap-2">
          <span class="retro-count">{{ String(item.count).padStart(3, '0') }}</span>
          <span class="retro-link">{{ $t(item.label) }}</span>
        </NuxtLinkLocale>
      </li>
    </ul>
  </div>
</template>

<style scoped>
</style>
