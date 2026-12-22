<script setup lang="ts">
import type { NuxtError } from '#app'
import SiteApp from './app.vue'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()
const { localeProperties, t } = useI18n()
const localePath = useLocalePath()

const status = computed(() => props.error.status ?? props.error.statusCode ?? 500)
const is404 = computed(() => status.value === 404)
const title = computed(() => t(is404.value ? 'error.notFound' : 'error.generic'))

useHead(() => ({
  htmlAttrs: { lang: localeProperties.value.language },
  title: `${title.value} | ${t('site.title')}`,
}))
</script>

<template>
  <div class="isolate bg-default">
    <SiteApp>
      <template #notFound>
        <UError
          as="div"
          :error="{ status, statusText: title }"
          :redirect="localePath('/')"
          :clear="{
            label: t('site.menu.home'),
            icon: 'i-lucide-arrow-left',
            size: 'xl',
            ui: {
              base: 'text-lg px-6 border-2 border-inverted bg-transparent text-default hocus:bg-inverted hocus:text-inverted font-semibold',
            },
          }"
          class="min-h-0 grow"
          :ui="{
            statusCode: 'text-6xl font-serif font-normal mb-4',
            statusMessage: 'font-mono font-normal',
          }"
        >
          <template #statusCode>
            <UIcon
              v-if="is404"
              name="i-custom-404"
              class="mb-6 text-6xl"
              mode="svg"
              :aria-label="status"
              aria-hidden="false"
            />
            <template v-else>{{ status }}</template>
          </template>
        </UError>
      </template>
    </SiteApp>
  </div>
</template>

<style scoped>
</style>
