<script setup lang="ts">
import * as uiLocales from '@nuxt/ui/locale'
import { contactList } from '@/data/personal'

const { locale, locales, localeProperties, setLocale, t } = useI18n()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const isHomePage = computed(() => routeBaseName(route) === 'index')

const [DefineMenu, ReuseMenu] = createReusableTemplate<{ sidebar?: boolean }>()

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
    : () => setLocale(code),
})))

const i18nHead = useLocaleHead()

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  title: t('nav.home'),
  titleTemplate: '%s | Oliver Mak',
  link: i18nHead.value.link || [],
  meta: i18nHead.value.meta || [],
}))
</script>

<template>
  <UApp :locale="uiLocales[localeProperties.nuxtUiCode as keyof typeof uiLocales]">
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
    <NuxtPage v-slot="{ Component, route: pageRoute }" :page-key="page => String(routeBaseName(page) ?? page.path)" :transition="{ name: 'page', mode: 'out-in' }">
      <div>
        <UMain>
          <NuxtLayout>
            <component :is="Component" />
          </NuxtLayout>
        </UMain>

        <UFooter
          v-if="pageRoute.meta.showFooter !== false"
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
                  body: 'divide-y space-y-6 [&>section]:not-last:pb-6',
                }"
              >
                <button type="button" class="cursor-pointer p-0 hover:underline focus-visible:underline">
                  {{ $t('site.credits') }}
                </button>

                <template #body>
                  <section>
                    <h3>{{ $t('site.bgm.creditTitle') }}</h3>
                    <p lang="ja" class="mb-1 text-lg">{{ $t('site.bgm.track') }}</p>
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
                        mt-5 inline-flex items-center gap-1 text-sm
                        font-medium underline underline-offset-4
                        hover:text-muted
                      "
                    >
                      {{ $t('site.bgm.viewTrack') }}
                      <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
                    </a>
                  </section>

                  <section>
                    <h3>{{ $t('site.discogs.creditTitle') }}</h3>
                    <p>{{ $t('site.discogs.attribution') }}</p>
                    <p class="mt-3 text-sm/relaxed text-toned">{{ $t('site.discogs.disclaimer') }}</p>
                  </section>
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
    </NuxtPage>

    <SiteBackground :wave-active="isHomePage" />
  </UApp>
</template>

<style scoped>
</style>
