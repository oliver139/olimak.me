<script setup lang="ts">
interface Contact {
  name: string
  href: string
  icon: string
}
const contactList: Contact[] = [
  {
    name: 'Bluesky',
    icon: 'i-bxl-github',
    href: 'https://github.com/oliver139',
  },
  {
    name: 'GitHub',
    icon: 'i-bxl-bluesky',
    href: 'https://bsky.app/profile/oliver139.dev',
  },
  {
    name: 'X',
    icon: 'i-bxl-twitter-x',
    href: 'https://x.com/oliver139_dev',
  },
]
</script>

<template>
  <div
    id="greetings"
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
        <li v-for="contact in contactList" :key="contact.name">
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
            :aria-label="contact.name"
          />
        </li>
      </ul>
      <h1 id="home-hero-title" class="font-serif text-4xl/tight text-highlighted sm:text-6xl lg:text-7xl">
        {{ $t('home.hero.title') }}
      </h1>
      <p class="text-xl/relaxed text-toned sm:text-2xl lg:text-3xl">
        {{ $t('home.hero.subtitle') }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>
