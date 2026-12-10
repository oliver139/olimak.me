<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <div>
    <h1>{{ title }}</h1>
  </div>
</template>

<style scoped>

</style>
