<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <div class="w-full max-w-3xl space-y-10 pb-8 lg:px-4">
    <h1 class="font-serif text-4xl/tight text-highlighted sm:text-6xl">{{ title }}</h1>

    <section class="space-y-4" aria-labelledby="products-heading">
      <h2 id="products-heading" class="font-serif text-3xl text-highlighted">{{ $t('sideQuests.product') }}</h2>
      <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
        <li v-for="item in 3" :key="item">{{ $t('sideQuests.productPlaceholder', { number: item }) }}</li>
      </ul>
    </section>

    <section class="space-y-4" aria-labelledby="pull-requests-heading">
      <h2 id="pull-requests-heading" class="font-serif text-3xl text-highlighted">{{ $t('sideQuests.pullRequests') }}</h2>
      <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
        <li v-for="item in 3" :key="item">{{ $t('sideQuests.pullRequestPlaceholder', { number: item }) }}</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>

</style>
