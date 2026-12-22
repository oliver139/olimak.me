<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.credits'))

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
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
