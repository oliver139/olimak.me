<template>
  <UApp :locale="locales[localeProperties.nuxtUiCode as keyof typeof locales]">
    <UHeader
      :title="$t('site.logoText')"
      mode="slideover"
      :toggle="{
        class: 'size-10 p-0',
        variant: 'ghost',
      }"
    >
      <template #title>
        <SiteLogo class="w-9" />
      </template>
      <template #right>
        <ThemeToggler />
      </template>
      <template #content>
        asd
      </template>
    </UHeader>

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
  title: $t('nav.home'),
  titleTemplate: '%s | Oliver Mak',
  link: i18nHead.value.link || [],
  meta: i18nHead.value.meta || [],
})
</script>
