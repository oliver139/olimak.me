<script setup lang="ts">
import type { spriteSheets } from '@/retro/sprites'
import { contactList } from '@/data/personal'

interface Props {
  modernHref: string
}

defineProps<Props>()

interface Badge {
  icon: keyof typeof spriteSheets
  class: string
}

const badges: Record<string, Badge> = {
  'site.contact.github': { icon: 'github', class: 'bg-linear-to-b from-[#544c71] to-[#120f25] text-white' },
  'site.contact.bluesky': { icon: 'bluesky', class: 'bg-linear-to-b from-[#188edc] to-[#0039ae] text-white' },
  'site.contact.x': { icon: 'twitter', class: 'bg-[#14131c] text-white [&_span]:text-xs' },
  'site.contact.email': { icon: 'mail', class: 'bg-linear-to-b from-[#fff978] to-[#ff9c18] text-[#34004c]' },
}

const contacts = contactList.map(contact => ({ ...contact, badge: badges[contact.labelKey] }))
</script>

<template>
  <footer class="text-center">
    <div class="retro-rule" />
    <p
      class="
        mt-4 flex items-center justify-center gap-3
        font-serif text-xl font-bold text-(--accent) italic
      "
    >
      <span aria-hidden="true">✦</span>
      {{ $t('retro.thanks') }}
      <span aria-hidden="true">✦</span>
    </p>
    <ul
      class="
        mt-3 flex flex-wrap justify-center gap-2
        max-sssm:mx-auto max-sssm:max-w-56
      "
    >
      <li v-for="(contact, index) in contacts" :key="contact.href">
        <a
          :href="contact.href"
          target="_blank"
          rel="noopener noreferrer"
          class="
            retro-bevel flex h-[31px] w-22 items-center
            justify-center gap-1 font-sans text-[11px] font-bold
            whitespace-nowrap
            hover:brightness-125
          "
          :class="contact.badge?.class"
        >
          <RetroSprite
            v-if="contact.badge"
            :icon="contact.badge.icon"
            class="size-5 motion-safe:animate-[badge-flip_4s_steps(12)_infinite]"
            :style="{ animationDelay: `${index}s` }"
          />
          <UIcon v-else :name="contact.icon" class="size-5" aria-hidden="true" />
          <span>{{ contact.labelKey === 'site.contact.x' ? $t('retro.twitter') : $t(contact.labelKey) }}</span>
        </a>
      </li>
    </ul>
    <small
      class="
        mt-4 flex flex-wrap justify-center gap-x-2
        gap-y-1 font-mono text-sm
      "
    >
      <span class="max-sssm:basis-full">{{ $t('site.footer') }}</span>
      <span class="max-sssm:hidden" aria-hidden="true">•</span>
      <NuxtLinkLocale to="/credits" class="retro-link">{{ $t('site.credits') }}</NuxtLinkLocale>
      <span aria-hidden="true">•</span>
      <a :href="modernHref" class="retro-link" @click="closeAndSwitchEdition">{{ $t('retro.modernSite') }}</a>
    </small>
  </footer>
</template>

<style scoped>
</style>
