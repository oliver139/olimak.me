<script setup lang="ts">
import { japanVisits } from '@/data/japan-visits'

const { t } = useI18n()
const visits = { ...japanVisits }
useHead({
  title: t('site.menu.japan'),
})
</script>

<template>
  <div class="space-y-5">
    <h1>{{ $t('site.menu.japan') }}</h1>
    <p>{{ $t('unlockJapan.intro') }}</p>
    <div
      class="
        airmail relative border-8 bg-[#fff7d9] px-3
        py-5 text-[#18376b] [--ui-bg:#fff7d9] [--ui-text-muted:#584230] [--ui-text-toned:#18376b]
        [--ui-text:#18376b]
        sm:p-7
      "
    >
      <div
        class="
          absolute top-4 left-4 rotate-[-8deg] text-center
          font-sans text-xs font-bold uppercase
          sm:top-8 sm:left-8
        "
        aria-hidden="true"
      >
        <div class="border-2 border-dashed bg-[#d1eeff] p-1 sm:p-2">
          <RetroSprite icon="japan" class="mx-auto size-10 sm:size-18" />
          {{ $t('retro.japan') }}
        </div>
        <span
          class="
            mt-2 block rotate-15 border-2 border-double
            border-[#b3323c] px-1 text-[#b3323c]
          "
        >{{ $t('retro.airmail') }}</span>
      </div>
      <JapanPrefectureMap :visits="visits" />
    </div>
  </div>
</template>

<style scoped>
.airmail {
  border-image: repeating-linear-gradient(-45deg, #173775 0 12px, #fff7d9 12px 22px, #b3323c 22px 34px, #fff7d9 34px 44px) 8;
}
</style>
