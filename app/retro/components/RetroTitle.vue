<script setup lang="ts">
const id = useId()
const title = computed(() => $t('retro.title'))
</script>

<template>
  <div class="relative mx-auto w-full text-center">
    <div
      class="
        flex items-center justify-center gap-3 text-xl
        font-bold text-(--accent) italic [text-shadow:2px_2px_var(--edge)]
        sm:text-2xl
      "
    >
      <RetroSprite icon="star" class="size-5 motion-safe:animate-[glint_2s_steps(3)_infinite]" />
      {{ $t('retro.welcome') }}
      <RetroSprite icon="star" class="size-5 motion-safe:animate-[glint_2s_steps(3)_-1s_infinite]" />
    </div>
    <h1>
      <span class="sr-only">{{ title }}</span>
      <!-- Offset the viewBox to balance the italic letters' right overhang. -->
      <svg viewBox="5 0 760 100" class="w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient :id="`${id}-rainbow`">
            <stop stop-color="#ff3885" />
            <stop offset=".12" stop-color="#ff762c" />
            <stop offset=".24" stop-color="#ffff2d" />
            <stop offset=".38" stop-color="#70ff47" />
            <stop offset=".52" stop-color="#12fffa" />
            <stop offset=".68" stop-color="#44b0ff" />
            <stop offset=".8" stop-color="#ca77ff" />
            <stop offset=".91" stop-color="#ff5ce2" />
            <stop offset="1" stop-color="#ff5086" />
          </linearGradient>
          <linearGradient :id="`${id}-bevel`" x2="0" y2="1">
            <stop stop-color="white" stop-opacity=".85" />
            <stop offset=".35" stop-color="white" stop-opacity=".1" />
            <stop offset=".51" stop-color="#ffffed" stop-opacity=".48" />
            <stop offset=".52" stop-color="#220045" stop-opacity=".24" />
            <stop offset=".78" stop-color="white" stop-opacity="0" />
            <stop offset="1" stop-color="#180057" stop-opacity=".32" />
          </linearGradient>
          <path :id="`${id}-curve`" d="M12 77 Q380 27 748 77" />
          <text
            :id="`${id}-letters`"
            font-family="Arial Black, Arial, sans-serif"
            font-size="61"
            font-weight="1000"
            font-style="italic"
            letter-spacing="-2"
            text-anchor="middle"
            textLength="736"
            lengthAdjust="spacingAndGlyphs"
            stroke-linejoin="round"
          >
            <textPath :href="`#${id}-curve`" startOffset="50%">{{ title }}</textPath>
          </text>
        </defs>
        <use
          :href="`#${id}-letters`"
          stroke="#0e002c"
          stroke-width="8"
          x="1"
          y="6"
        />
        <use :href="`#${id}-letters`" stroke="#8051ef" stroke-width="4" y="5" />
        <use :href="`#${id}-letters`" stroke="#21115c" stroke-width="5" y="2" />
        <!-- WebKit can clip the gradient at the right edge of the final letter. -->
        <use :href="`#${id}-letters`" fill="#ff5086" stroke="#fffadc" stroke-width="2.5" />
        <use :href="`#${id}-letters`" :fill="`url(#${id}-rainbow)`" />
        <use :href="`#${id}-letters`" :fill="`url(#${id}-bevel)`" />
      </svg>
    </h1>
  </div>
</template>

<style scoped>
</style>
