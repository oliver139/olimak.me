<script setup lang="ts">
import type { Creation } from '@/data/creations'

interface Props {
  product: Creation
}

const props = defineProps<Props>()
const { t } = useI18n()
const productKey = computed(() => `sideQuests.${props.product.id}`)
const name = computed(() => t(`${productKey.value}.name`))
</script>

<template>
  <UModal :title="name" :transition="false" :ui="{ content: 'max-w-4xl rounded-none', header: 'min-h-16', title: 'sr-only', body: 'grid items-center gap-6 md:grid-cols-2 md:gap-8' }">
    <button
      type="button"
      class="
        flex cursor-pointer flex-col items-center gap-2
        px-3 py-2 font-medium
        hover:bg-elevated
        focus-visible:bg-elevated
      "
    >
      <NuxtImg
        :src="product.logo"
        provider="none"
        alt=""
        width="80"
        height="80"
      />
      {{ name }}
    </button>

    <template #body>
      <div class="flex flex-col items-center gap-4">
        <NuxtImg
          :src="product.logo"
          provider="none"
          :alt="name"
          width="64"
          height="64"
        />
        <NuxtImg
          :src="product.screenshot"
          provider="none"
          :alt="t('sideQuests.screenshot', { name })"
          width="640"
          height="400"
          class="w-full border border-muted"
        />
      </div>
      <div class="space-y-4 leading-relaxed">
        <p>{{ t(`${productKey}.intro`) }}</p>
        <p>{{ t(`${productKey}.details`) }}</p>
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
          {{ t('sideQuests.visit', { name }) }}
          <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </a>
      </div>
    </template>
  </UModal>
</template>

<style scoped>

</style>
