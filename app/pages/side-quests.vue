<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <h1>{{ title }}</h1>
</template>

<style scoped>

</style>
