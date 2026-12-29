<script setup lang="ts">
import { contactList } from '@/data/personal'
</script>

<template>
  <div
    class="
      hero flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col justify-between
      gap-8 py-6
      lg:px-4 lg:py-12
    "
    aria-labelledby="home-hero-title"
  >
    <HomeHeroGraphic class="size-40 shrink-0 self-end sm:size-48 lg:size-56" />
    <div class="space-y-4 pb-4 lg:space-y-6">
      <ul class="flex gap-2">
        <li v-for="contact in contactList" :key="contact.href">
          <UButton
            color="primary"
            class="size-12 p-0"
            variant="ghost"
            :icon="contact.icon"
            :to="contact.href"
            target="_blank"
            :ui="{
              leadingIcon: 'size-9',
            }"
            :aria-label="$t(contact.labelKey)"
          />
        </li>
        <li>
          <SiteRetroLink placement="hero" />
        </li>
      </ul>
      <h1
        id="home-hero-title"
        class="
          font-serif text-4xl/tight text-highlighted transition-font
          sm:text-6xl
          lg:text-7xl
          [&:lang(ja)]:text-balance
        "
      >
        <I18nT keypath="home.hero.title" scope="global">
          <template #name>
            <NuxtLinkLocale
              to="/about"
              class="
                whitespace-nowrap underline decoration-dashed decoration-3 underline-offset-[0.25em]
                transition-font
                hocus:text-muted
              "
            >
              {{ $t('site.title') }}
            </NuxtLinkLocale>
          </template>
        </I18nT>
      </h1>
      <p class="text-xl/relaxed text-toned transition-font sm:text-2xl lg:text-3xl">
        {{ $t('home.hero.subtitle') }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>
