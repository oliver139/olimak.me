<script setup lang="ts">
import type { Locale } from 'vue-i18n'

const { locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

function switchLanguage(code: Locale) {
  if (route.name) {
    return setLocale(code)
  }

  // Unmatched URLs have no named route for i18n to switch.
  const prefix = localePath('/')
  const path = route.path.startsWith(`${prefix}/`)
    ? route.path.slice(prefix.length)
    : route.path
  return navigateTo({ path: localePath('/', code) + path, query: route.query, hash: route.hash })
}

const languageItems = computed(() => locales.value.map(({ code, name, language }) => ({
  label: name,
  language,
  type: 'checkbox' as const,
  checked: code === locale.value,
  onSelect: code === locale.value
    ? undefined
    : () => switchLanguage(code),
})))
</script>

<template>
  <UDropdownMenu
    :items="languageItems"
    checked-icon="i-iconoir-fast-arrow-left"
    size="lg"
    :content="{ align: 'end' }"
    :ui="{ content: 'w-40 rounded-none motion-reduce:animate-none! ring-0', group: 'space-y-2 p-0', item: 'min-h-10 cursor-pointer items-center before:rounded-none border hover:bg-inverted hover:text-inverted!' }"
  >
    <UButton
      color="primary"
      class="size-10 p-0"
      variant="ghost"
      icon="i-iconoir-translate"
      size="xl"
      :aria-label="$t('site.switchLanguage')"
    />
    <template #item-label="{ item }">
      <span :lang="item.language">{{ item.label }}</span>
    </template>
  </UDropdownMenu>
</template>

<style scoped>
</style>
