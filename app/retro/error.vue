<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()
const { t } = useI18n()
const status = computed(() => props.error.status ?? props.error.statusCode ?? 500)
const message = computed(() => t(status.value === 404
  ? 'error.notFound'
  : 'error.generic'))
const localePath = useLocalePath()
useHead(() => ({
  htmlAttrs: { lang: 'en' },
  title: `${message.value} | ${t('retro.title')}`,
}))
</script>

<template>
  <UApp :toaster="null">
    <NuxtLayout name="default">
      <UError
        as="div"
        :error="{ status, statusText: message }"
        :redirect="localePath('/')"
        :clear="{ label: t('site.menu.home'), variant: 'link', class: 'retro-button px-6 py-2 text-[#0000bb]! text-lg' }"
        class="min-h-80"
      >
        <template #statusCode>
          <RetroSprite icon="rocket" class="mx-auto size-20" />
          <strong class="font-mono text-6xl text-(--accent)">{{ status }}</strong>
        </template>
      </UError>
    </NuxtLayout>
  </UApp>
</template>

<style scoped>
</style>
