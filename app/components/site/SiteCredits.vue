<script setup lang="ts">
interface Props {
  variant: 'page' | 'dialog'
}

const props = defineProps<Props>()
const isPage = computed(() => props.variant === 'page')
const headingTag = computed(() => isPage.value ? 'h2' : 'h3')
const sectionClass = computed(() => isPage.value && 'space-y-4 border p-6 lg:p-8 lg:text-lg xl:text-xl')
const headingClass = computed(() => isPage.value && 'flex items-center gap-2 font-mono text-xl font-medium heading-prompt lg:text-2xl')
</script>

<template>
  <div :class="isPage ? 'space-y-8 [&_a]:italic' : 'space-y-6 divide-y [&>section]:not-last:pb-6'">
    <section :class="sectionClass">
      <component :is="headingTag" :class="headingClass">{{ $t('site.bgm.creditTitle') }}</component>
      <p lang="ja" :class="!isPage && 'mb-1 text-lg'">{{ $t('site.bgm.track') }}</p>
      <I18nT keypath="site.bgm.byline" tag="p" scope="global">
        <template #composer>
          <a href="https://opentracks.com/creator/detail/418" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-muted">
            <span lang="ja">{{ $t('site.bgm.composer') }}</span> ({{ $t('site.bgm.composerRomanized') }})
          </a>
        </template>
      </I18nT>
      <a
        href="https://opentracks.com/bgm/detail/16441"
        target="_blank"
        rel="noopener noreferrer"
        class="
          inline-flex items-center gap-1 underline underline-offset-4
          hover:text-muted
        "
        :class="!isPage && 'mt-5 text-sm font-medium'"
      >
        {{ $t('site.bgm.viewTrack') }}
        <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
      </a>
    </section>

    <section :class="sectionClass">
      <component :is="headingTag" :class="headingClass">{{ $t('site.discogs.creditTitle') }}</component>
      <p>{{ $t('site.discogs.attribution') }}</p>
      <p :class="!isPage && 'mt-3 text-sm/relaxed text-toned'">{{ $t('site.discogs.disclaimer') }}</p>
    </section>
  </div>
</template>

<style scoped>
</style>
