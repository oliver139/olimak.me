<script setup lang="ts">
definePageMeta({
  layout: {
    name: 'default',
    props: { padded: false },
  },
})
</script>

<template>
  <section
    class="
      flex flex-1 flex-col justify-between gap-8
      px-4 py-12
      sm:px-6 sm:py-16
      lg:px-12 lg:py-20
    "
    aria-labelledby="home-hero-title"
  >
    <HomeHeroGraphic class="size-40 shrink-0 self-end sm:size-48 lg:size-56" />

    <div class="space-y-6">
      <h1
        id="home-hero-title"
        class="font-serif text-4xl/tight text-highlighted sm:text-6xl lg:text-7xl"
      >
        {{ $t('home.hero.title') }}
      </h1>
      <p class="text-xl/relaxed text-toned sm:text-2xl lg:text-3xl">
        {{ $t('home.hero.subtitle') }}
      </p>
    </div>
  </section>
</template>

<style scoped>

</style>
