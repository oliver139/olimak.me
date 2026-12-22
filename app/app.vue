<script setup lang="ts">
import type { VNode } from 'vue'

const { baseUrl, locale, t } = useI18n()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const pageName = computed(() => routeBaseName(route))
const isHomePage = computed(() => pageName.value === 'index')
const isErrorPage = !!useSlots().notFound

// Nuxt UI can't infer zh_tw from zh-Hant. Keep its English fallback if loading fails.
function loadZhTw() {
  return import('@nuxt/ui/runtime/locale/zh_tw.js')
    .then(module => module.default)
    .catch(() => undefined)
}

const zhTw = shallowRef(locale.value === 'zh'
  ? await loadZhTw()
  : undefined)

useRuntimeHook('i18n:beforeLocaleSwitch', async ({ newLocale }) => {
  if (newLocale === 'zh' && !zhTw.value) {
    zhTw.value = await loadZhTw()
  }
})

const [DefinePage, ReusePage] = createReusableTemplate<{ page?: VNode, showFooter?: boolean }>({
  props: { page: null, showFooter: null },
})

// The error page supplies its own title and language metadata.
if (!isErrorPage) {
  const i18nHead = useLocaleHead()
  const siteUrl = new URL(baseUrl.value, useRequestURL())
  const socialImage = computed(() => new URL(`/images/og-${locale.value}.jpg`, siteUrl).href)
  const titleTemplate = computed(() => `%s | ${t('site.title')}`)
  const description = computed(() => {
    const fallback = t('about.description')
    return pageName.value
      ? t(`pageDescriptions.${pageName.value}`, fallback)
      : fallback
  })

  useSeoMeta({
    description,
    ogTitle: () => isHomePage.value
      ? t('home.ogTitle')
      : titleTemplate.value,
    ogDescription: description,
    ogImage: socialImage,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterImage: socialImage,
    twitterTitle: titleTemplate,
    twitterDescription: description,
  })

  useHead(() => ({
    htmlAttrs: i18nHead.value.htmlAttrs,
    title: t('nav.home'),
    titleTemplate: titleTemplate.value,
    link: i18nHead.value.link || [],
    meta: i18nHead.value.meta || [],
  }))
}
</script>

<template>
  <UApp :locale="locale === 'zh' ? zhTw : undefined">
    <SiteHeader />

    <NuxtRouteAnnouncer />
    <DefinePage v-slot="{ page, showFooter }">
      <div class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col">
        <UMain :class="isErrorPage && 'flex flex-col'">
          <NuxtLayout :class="isErrorPage && 'grow'">
            <slot name="notFound">
              <component :is="page" />
            </slot>
          </NuxtLayout>
        </UMain>

        <SiteFooter v-if="showFooter !== false" />
      </div>
    </DefinePage>

    <ReusePage v-if="isErrorPage" />
    <NuxtPage v-else v-slot="{ Component, route: pageRoute }" :page-key="page => String(routeBaseName(page) ?? page.path)" :transition="{ name: 'page', mode: 'out-in' }">
      <ReusePage :page="Component" :show-footer="pageRoute.meta.showFooter" />
    </NuxtPage>

    <SiteBackground :wave-active="isHomePage || isErrorPage" />
  </UApp>
</template>

<style scoped>
</style>
