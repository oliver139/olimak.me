<script setup lang="ts">
const route = useRoute()
const routeBaseName = useRouteBaseName()
const pageName = computed(() => routeBaseName(route) ?? 'index')
const isHome = computed(() => pageName.value === 'index')
const { t, baseUrl } = useI18n()
const head = useLocaleHead()
const title = computed(() => t('retro.title'))
const titleTemplate = computed(() => isHome.value
  ? title.value
  : `%s | ${title.value}`)
const description = computed(() => t(`pageDescriptions.${pageName.value}`, t('about.description')))
const imageUrl = new URL('/images/retro/preview.jpg', baseUrl.value).href

useHead(() => ({
  ...head.value,
  title: pageName.value === 'blog'
    ? t('site.menu.blog')
    : t('nav.home'),
  titleTemplate: titleTemplate.value,
}))
useSeoMeta({
  description,
  ogTitle: titleTemplate,
  ogDescription: description,
  ogImage: imageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  twitterCard: 'summary_large_image',
  twitterImage: imageUrl,
  twitterTitle: titleTemplate,
  twitterDescription: description,
})
</script>

<template>
  <UApp :toaster="null">
    <NuxtRouteAnnouncer />
    <UTheme :props="{ modal: { transition: false } }">
      <NuxtLayout name="default" :home="isHome">
        <NuxtPage />
      </NuxtLayout>
    </UTheme>
  </UApp>
</template>

<style scoped>
</style>
