<template>
  <UApp :locale="locales[localeProperties.nuxtUiCode as keyof typeof locales]">
    <UHeader />

    <UMain>
      <NuxtRouteAnnouncer />
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <UFooter />

    <SiteBackground />
  </UApp>
</template>

<script setup lang="ts">
import * as locales from '@nuxt/ui/locale'

const { localeProperties } = useI18n()

const i18nHead = useLocaleHead()

useHead({
  htmlAttrs: i18nHead.value.htmlAttrs,
  title: 'asd',
  titleTemplate: '%s | Oliver Mak',
  link: i18nHead.value.link || [],
  meta: i18nHead.value.meta || [],
})
</script>
