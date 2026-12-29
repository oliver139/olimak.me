<script setup lang="ts">
interface Props {
  home?: boolean
}

defineProps<Props>()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const page = computed(() => routeBaseName(route))
const onShelf = computed(() => page.value?.startsWith('collections-'))
const mounted = useMounted()

// Let the modern site restore the visitor's language. Fragments are client-only.
const modernHref = computed(() => {
  const path = mounted.value
    ? route.fullPath
    : route.fullPath.split('#')[0]
  return `https://olimak.me${path}`
})
</script>

<template>
  <div
    id="top"
    class="
      relative mx-auto w-full max-w-196 px-3
      py-5
      sm:py-7
    "
  >
    <div class="pointer-events-none relative hidden min-[980px]:block" aria-hidden="true">
      <RetroSprite icon="saturn" class="absolute top-30 -left-26 size-23 motion-safe:animate-[drift_6s_ease-in-out_infinite_alternate]" />
      <RetroSprite icon="rocket" class="absolute top-55 -right-23 size-16 motion-safe:animate-[drift_4s_ease-in-out_infinite_alternate-reverse]" />
    </div>
    <a
      :href="modernHref"
      class="
        retro-bevel mx-auto mb-3 flex h-[31px]
        w-22 items-center justify-center gap-1 bg-linear-to-b
        from-white via-[#e4e4ee] to-[#9b9bad] text-center font-sans
        text-[11px]/[11px] font-bold text-[#111155]
        active:translate-y-px
        sm:absolute sm:top-7 sm:right-3 sm:z-10 sm:mb-0
        hocus:brightness-110
      "
      :class="!home && 'sm:mt-1'"
      @click="closeAndSwitchEdition"
    >
      <RetroSprite icon="time-machine" class="size-6 shrink-0" />
      <span class="w-12">{{ $t('retro.future') }}<span class="sr-only"> {{ $t('retro.modernSite') }}</span></span>
    </a>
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
    <RetroFooter :modern-href="modernHref" />
  </div>
</template>

<style scoped>
</style>
