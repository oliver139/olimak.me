<script setup lang="ts">
const { t } = useI18n()
useHead({
  title: t('site.credits'),
})
</script>

<template>
  <div class="space-y-5">
    <h1>{{ $t('site.credits') }}</h1>
    <h2>{{ $t('site.discogs.creditTitle') }}</h2>
    <p>{{ $t('site.discogs.attribution') }}</p>
    <p>{{ $t('site.discogs.disclaimer') }}</p>
  </div>
</template>

<style scoped>
</style>
