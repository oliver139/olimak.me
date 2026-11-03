<script setup lang="ts">
import * as locales from '@nuxt/ui/locale'

const { localeProperties } = useI18n()
const route = useRoute()
const routeBaseName = useRouteBaseName()
const isHomePage = computed(() => routeBaseName(route) === 'index')

const [DefineMenu, ReuseMenu] = createReusableTemplate<{ mobile: boolean }>({
  inheritAttrs: false,
})

const menuItems = shallowRef([
  { label: 'site.menu.home', to: '/' },
  { label: 'site.menu.tools', to: '/tools' },
  { label: 'site.menu.recipes', to: '/recipes' },
  { label: 'site.menu.japan', to: '/unlock-japan' },
  { label: 'site.menu.blog', to: '/blog' },
])

const i18nHead = useLocaleHead()

useHead({
  htmlAttrs: i18nHead.value.htmlAttrs,
  title: $t('nav.home'),
  titleTemplate: '%s | Oliver Mak',
  link: i18nHead.value.link || [],
  meta: i18nHead.value.meta || [],
})
</script>

<template>
  <UApp :locale="locales[localeProperties.nuxtUiCode as keyof typeof locales]">
    <DefineMenu v-slot="{ mobile }">
      <ul :class="mobile ? 'flex flex-col gap-4 p-4' : 'hidden gap-6 px-2 lg:flex'">
        <li v-for="item in menuItems" :key="item.label">
          <NuxtLinkLocale :to="item.to" class="header-menu-link" active-class="is-active" :class="{ 'block py-2': mobile }">
            {{ $t(item.label) }}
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
      }"
    >
      <template #title>
        <SiteLogo class="w-9" />
      </template>
      <template #right>
        <ReuseMenu :mobile="false" />
        <UButton
          color="primary"
          class="size-10 p-0"
          variant="ghost"
          icon="i-iconoir-github"
          to="https://github.com/oliver139"
          target="_blank"
          :aria-label="$t('site.githubProfile')"
        />
        <ThemeToggler />
      </template>
      <template #content>
        <ReuseMenu :mobile="true" />
      </template>
    </UHeader>

    <UMain>
      <NuxtRouteAnnouncer />
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <!-- <UFooter /> -->

    <SiteBackground :wave-active="isHomePage" />
  </UApp>
</template>

<style scoped>
.header-menu-link {
  border-bottom: 1px solid transparent;
}

.header-menu-link.is-active {
  border-bottom-color: currentColor;
}
</style>
