<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.credits'))
const description = computed(() => `${t('site.bgm.creditTitle')} · ${t('site.discogs.creditTitle')}`)

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <div class="space-y-8 text-justify">
    <h1 class="text-5xl">{{ title }}</h1>
    <SiteCredits variant="page" />
  </div>
</template>

<style scoped>
</style>
