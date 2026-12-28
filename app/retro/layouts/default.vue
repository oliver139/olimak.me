<script setup lang="ts">
interface Props {
  home?: boolean
}

defineProps<Props>()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const page = computed(() => routeBaseName(route))
const onShelf = computed(() => page.value?.startsWith('collections-'))
</script>

<template>
  <div
    id="top"
    class="
      mx-auto w-full max-w-196 px-3 py-5
      sm:py-7
    "
  >
    <div class="pointer-events-none relative hidden min-[980px]:block" aria-hidden="true">
      <RetroSprite icon="saturn" class="absolute top-30 -left-26 size-23 motion-safe:animate-[drift_6s_ease-in-out_infinite_alternate]" />
      <RetroSprite icon="rocket" class="absolute top-55 -right-23 size-16 motion-safe:animate-[drift_4s_ease-in-out_infinite_alternate-reverse]" />
    </div>
    <header v-if="!home" class="mb-6">
      <NuxtLinkLocale
        to="/"
        class="
          mx-auto mb-5 flex w-fit items-center
          gap-3 text-2xl font-bold text-(--accent) italic
          [text-shadow:2px_2px_var(--edge)]
          sm:text-4xl
        "
      >
        <RetroLogo class="h-10" />
        {{ $t('retro.title') }}
      </NuxtLinkLocale>
      <RetroNav />
    </header>
    <main :class="!home && 'retro-page mb-6 p-4 sm:p-7'" :data-page="page">
      <NuxtLinkLocale v-if="onShelf" to="/collections" class="retro-link mb-4 inline-block">
        ← {{ $t('site.menu.collections') }}
      </NuxtLinkLocale>
      <slot />
    </main>
    <div v-if="!home" class="mb-5 text-center text-lg">
      <a href="#top" class="retro-link">↑ {{ $t('retro.top') }}</a>
    </div>
    <RetroFooter />
  </div>
</template>

<style scoped>
</style>
