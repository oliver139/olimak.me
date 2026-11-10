<script setup lang="ts">
const title = computed(() => $t('collections.recipe.title'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.recipe.intro') }}</p>
    </div>

    <article class="space-y-3">
      <h2 class="font-serif text-3xl">{{ $t(`collections.coffee.title`) }}</h2>
      <ul class="list-disc space-y-3 pl-4 text-lg">
        <li v-for="item in 3" :key="item">{{ $t(`collections.coffee.placeholder`, { number: item }) }}</li>
      </ul>
    </article>
  </div>
</template>

<style scoped>

</style>
