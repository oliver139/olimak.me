<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.recipes'))
const categories = ['coffee', 'tea', 'cocktail'] as const

useHead({ title })
</script>

<template>
  <div class="w-full max-w-3xl space-y-10 pb-8 lg:px-4">
    <div class="space-y-6">
      <h1 class="font-serif text-4xl/tight text-highlighted sm:text-6xl">{{ title }}</h1>
      <p class="text-lg/relaxed text-toned">{{ $t('recipes.intro') }}</p>
    </div>

    <section v-for="category in categories" :key="category" class="space-y-4" :aria-labelledby="`${category}-heading`">
      <h2 :id="`${category}-heading`" class="font-serif text-3xl text-highlighted">{{ $t(`recipes.${category}.title`) }}</h2>
      <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
        <li v-for="item in 3" :key="item">{{ $t(`recipes.${category}.placeholder`, { number: item }) }}</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>

</style>
