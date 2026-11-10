<script setup lang="ts">
const title = computed(() => $t('site.menu.collections'))

interface Categories {
  key: string
  icon: string
  link: string | null
}
const categories = [
  { key: 'vinyl', icon: 'i-ph-vinyl-record-thin', link: null },
  { key: 'cassette', icon: 'i-ph-cassette-tape-thin', link: null },
  { key: 'recipe', icon: 'i-ph-book-bookmark-thin', link: '/collections/recipes' },
] as const satisfies Categories[]

useHead({ title })

// const menu =
</script>

<template>
  <div class="space-y-4">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.intro') }}</p>
    </div>

    <ul class="xl:w-5/12 xl:min-w-172">
      <li
        v-for="cat in categories"
        :key="cat.key"
        class="border-b border-current"
      >
        <NuxtLinkLocale v-if="cat.link" :to="cat.link" class="flex items-center gap-6 py-4">
          <UIcon :name="cat.icon" class="size-16 md:size-20" />
          <span class="text-xl md:text-2xl">{{ $t(`collections.${cat.key}.title`) }}</span>
        </NuxtLinkLocale>
        <div v-else class="flex items-center gap-6 py-4 text-muted">
          <UIcon :name="cat.icon" class="size-16 md:size-20" />
          <div>
            <p class="text-xl md:text-2xl">{{ $t(`collections.${cat.key}.title`) }}</p>
            <p class="text-sm">{{ $t('collections.comingSoon') }}</p>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
