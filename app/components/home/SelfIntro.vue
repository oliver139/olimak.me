<script setup lang="ts">

</script>

<template>
  <section id="self-intro" class="mx-auto max-w-300 space-y-10 py-20 text-justify">
    <h2 class="text-5xl">{{ $t('about.greeting') }}</h2>
    <div class="space-y-8 text-xl">
      <p>{{ $t('about.profile.intro') }}</p>
      <p>{{ $t('about.openSource.community') }}</p>
      <p>{{ $t('about.openSource.contributing') }}</p>
      <p>{{ $t('about.thoughts.ai') }}</p>
      <I18nT keypath="about.interests.recipes" tag="p" scope="global">
        <template #link>
          <NuxtLinkLocale to="/collections/recipes" class="italic underline underline-offset-4">{{ $t('about.interests.recipesLink') }}</NuxtLinkLocale>
        </template>
      </I18nT>
      <I18nT keypath="about.interests.collections" tag="p" scope="global">
        <template #link>
          <NuxtLinkLocale to="/collections" class="italic underline underline-offset-4">{{ $t('about.interests.collectionsLink') }}</NuxtLinkLocale>
        </template>
      </I18nT>
    </div>
  </section>
</template>

<style lang="postcss" scoped>

</style>
