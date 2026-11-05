<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.tools'))

useHead({ title })
</script>

<template>
  <div class="w-full max-w-3xl space-y-10 pb-8 lg:px-4">
    <h1 class="font-serif text-4xl/tight text-highlighted sm:text-6xl">{{ title }}</h1>

    <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
      <li v-for="item in 3" :key="item">{{ $t('tools.placeholder', { number: item }) }}</li>
    </ul>
  </div>
</template>

<style scoped>

</style>
