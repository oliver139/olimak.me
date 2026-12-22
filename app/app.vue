<script setup lang="ts">
import type { VNode } from 'vue'
import { contactList } from '@/data/personal'

const { baseUrl, locale, locales, setLocale, t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const pageName = computed(() => routeBaseName(route))
const isHomePage = computed(() => pageName.value === 'index')
const isNotFound = !!useSlots().notFound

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

const [DefineMenu, ReuseMenu] = createReusableTemplate<{ sidebar?: boolean }>()
const [DefinePage, ReusePage] = createReusableTemplate<{ page?: VNode, showFooter?: boolean }>({
  props: { page: null, showFooter: null },
})

const menuItems = shallowRef([
  { label: 'site.menu.home', to: '/' },
  { label: 'site.menu.about', to: '/about' },
  { label: 'site.menu.sideQuests', to: '/side-quests' },
  { label: 'site.menu.use', to: '/use' },
  { label: 'site.menu.collections', to: '/collections' },
  { label: 'site.menu.japan', to: '/unlock-japan' },
  // { label: 'site.menu.blog', to: '/blog' },
])

const languageItems = computed(() => locales.value.map(({ code, name, language }) => ({
  label: name,
  language,
  type: 'checkbox' as const,
  checked: code === locale.value,
  onSelect: code === locale.value
    ? undefined
    : () => {
        if (route.name) {
          return setLocale(code)
        }

        // Unmatched URLs have no named route for i18n to switch.
        const prefix = localePath('/')
        const path = route.path.startsWith(`${prefix}/`)
          ? route.path.slice(prefix.length)
          : route.path
        return navigateTo({ path: localePath('/', code) + path, query: route.query, hash: route.hash })
      },
})))

// The error page supplies its own title and language metadata.
if (!isNotFound) {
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
    <DefineMenu v-slot="{ sidebar }">
      <ul
        class="flex"
        :class="sidebar ? 'grow flex-col pxb-5' : 'flex-row gap-5'"
      >
        <li
          v-for="item in menuItems"
          :key="item.label"
          :class="sidebar && 'mb-5'"
        >
          <NuxtLinkLocale
            :to="item.to"
            class="
              flex flex-row items-center gap-1.5 text-lg
              whitespace-nowrap transition-all
            "
            :class="sidebar ? `
              group border-b border-current p-2 pt-3
              hover:pl-4
              [&.active]:border-dashed
            ` : 'underline-offset-8 [&.active]:underline'"
            active-class="active"
          >
            <span>{{ $t(item.label) }}</span>
            <UIcon v-if="sidebar" name="i-iconoir-fast-arrow-left" class="hidden text-xl group-[.active]:block" />
          </NuxtLinkLocale>
        </li>
      </ul>
    </DefineMenu>

    <UHeader
      :title="$t('site.logoText')"
      :to="localePath('/')"
      mode="slideover"
      :toggle="{
        class: 'size-10 p-0',
        variant: 'ghost',
        size: 'xl',
      }"
      :ui="{
        title: 'rounded-none outline-offset-8!',
        container: 'transition-all',
      }"
    >
      <template #title>
        <SiteAnimatedLogo class="h-[50px]" effect-type="hover" />
      </template>
      <template #right>
        <ReuseMenu class="mr-2 hidden lg:flex" />
        <UButton
          color="primary"
          class="size-10 p-0"
          variant="ghost"
          icon="i-iconoir-github"
          to="https://github.com/oliver139"
          size="xl"
          target="_blank"
          :aria-label="$t('site.githubProfile')"
        />
        <SiteBgmToggle />
        <UDropdownMenu
          :items="languageItems"
          checked-icon="i-iconoir-fast-arrow-left"
          size="lg"
          :content="{ align: 'end' }"
          :ui="{
            content: 'w-40 rounded-none motion-reduce:animate-none! ring-0',
            group: 'space-y-2 p-0',
            item: 'min-h-10 cursor-pointer items-center before:rounded-none border hover:bg-inverted hover:text-inverted!',
          }"
        >
          <UButton
            color="primary"
            class="size-10 p-0"
            variant="ghost"
            icon="i-iconoir-translate"
            size="xl"
            :aria-label="$t('site.switchLanguage')"
          />
          <template #item-label="{ item }">
            <span :lang="item.language">{{ item.label }}</span>
          </template>
        </UDropdownMenu>
        <ThemeToggler toggle-style="square" />
      </template>
      <template #content="{ close }">
        <div class="flex justify-end pxt-5">
          <UButton
            color="primary"
            class="size-10 p-0"
            variant="ghost"
            icon="i-iconoir-xmark"
            size="xl"
            :aria-label="$t('site.closeMenu')"
            @click="close"
          />
        </div>
        <ReuseMenu :sidebar="true" />
        <SidebarMenuBackground class="absolute inset-0 -z-1" />
      </template>
    </UHeader>

    <NuxtRouteAnnouncer />
    <DefinePage v-slot="{ page, showFooter }">
      <div class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col">
        <UMain :class="isNotFound && 'flex flex-col'">
          <NuxtLayout :class="isNotFound && 'grow'">
            <slot name="notFound">
              <component :is="page" />
            </slot>
          </NuxtLayout>
        </UMain>

        <UFooter
          v-if="showFooter !== false"
          class="border-t"
        >
          <template #left>
            <small class="space-x-1.5">
              <span>{{ $t('site.footer') }}</span>
              <span aria-hidden="true">•</span>
              <UModal
                :title="$t('site.credits')"
                :ui="{
                  overlay: 'motion-reduce:animate-none!',
                  content: 'max-w-md rounded-none motion-reduce:animate-none!',
                  header: 'min-h-16',
                  title: 'm-0 font-sans text-2xl font-normal',
                }"
              >
                <button type="button" class="cursor-pointer p-0 hocus:underline">
                  {{ $t('site.credits') }}
                </button>

                <template #body>
                  <SiteCredits variant="dialog" />
                </template>
              </UModal>
            </small>
          </template>
          <template #right>
            <ul class="flex gap-3">
              <li v-for="contact in contactList" :key="contact.href">
                <UButton
                  color="primary"
                  class="flex p-0"
                  variant="ghost"
                  :icon="contact.icon"
                  :to="contact.href"
                  target="_blank"
                  :ui="{
                    leadingIcon: 'size-6',
                  }"
                  :aria-label="$t(contact.labelKey)"
                />
              </li>
            </ul>
          </template>
        </UFooter>
      </div>
    </DefinePage>

    <ReusePage v-if="isNotFound" />
    <NuxtPage v-else v-slot="{ Component, route: pageRoute }" :page-key="page => String(routeBaseName(page) ?? page.path)" :transition="{ name: 'page', mode: 'out-in' }">
      <ReusePage :page="Component" :show-footer="pageRoute.meta.showFooter" />
    </NuxtPage>

    <SiteBackground :wave-active="isHomePage || isNotFound" />
  </UApp>
</template>

<style scoped>
</style>
