<script setup lang="ts">
import type { Creation } from '@/data/creations'
import { LingderIntro, MaruIntro } from '#components'
import { resolveImage } from '@/data/images'

interface Props {
  product: Creation
}

const props = defineProps<Props>()

defineSlots<{
  visitIcon?: () => unknown
  close?: () => unknown
}>()

const { t } = useI18n()
const img = useImage()
const { creationScreenshots } = useAppConfig()
const introductions = { lingder: LingderIntro, maru: MaruIntro }
const screenshot = computed(() => resolveImage(img, {
  directory: 'creations',
  id: props.product.id,
  dimensions: creationScreenshots[props.product.id],
}).attrs)
</script>

<template>
  <UModal
    :title="product.name"
    :ui="{
      content: 'max-w-4xl rounded-none',
      header: 'min-h-16',
      title: 'm-0 font-normal font-sans text-2xl',
      body: 'grid items-center gap-6 md:grid-cols-2 md:gap-8',
    }"
  >
    <button
      type="button"
      class="
        flex cursor-pointer flex-col items-center gap-2
        px-3 py-2 font-medium transition-none
        hocus:bg-inverted hocus:text-inverted
      "
    >
      <NuxtImg
        :src="product.logo"
        provider="none"
        width="60"
        height="60"
        class="size-15"
        :alt="product.name"
      />
      {{ product.name }}
    </button>

    <template v-if="$slots.close" #close>
      <slot name="close" />
    </template>

    <template #body>
      <div class="flex flex-col items-center gap-4">
        <NuxtImg
          :src="product.logo"
          provider="none"
          :alt="product.name"
          width="64"
          height="64"
        />
        <NuxtImg
          v-bind="screenshot"
          :alt="t('sideQuests.screenshot', { name: product.name })"
          decoding="async"
          class="h-auto w-full max-w-104 border border-muted"
        />
      </div>
      <div class="space-y-4 leading-relaxed">
        <component :is="introductions[product.id]" />
        <a
          :href="product.url"
          target="_blank"
          rel="noopener noreferrer"
          class="
            inline-flex items-center gap-1 font-medium underline
            underline-offset-4
            hover:text-muted
          "
        >
          {{ t('sideQuests.visit', { name: product.name }) }}
          <slot name="visitIcon">
            <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
          </slot>
        </a>
      </div>
    </template>
  </UModal>
</template>

<style scoped>

</style>
