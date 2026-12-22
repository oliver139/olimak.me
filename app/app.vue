<script setup lang="ts">
import type { VNode } from 'vue'

const route = useRoute()
const routeBaseName = useRouteBaseName()
const pageName = computed(() => String(routeBaseName(route) ?? ''))
const isHomePage = computed(() => pageName.value === 'index')
const isErrorPage = !!useSlots().notFound

const uiLocale = await useSiteUiLocale()

const [DefinePage, ReusePage] = createReusableTemplate<{ page?: VNode, showFooter?: boolean }>({
  props: { page: null, showFooter: null },
})

// The error page supplies its own title and language metadata.
if (!isErrorPage) {
  useSiteSeo(pageName)
}
</script>

<template>
  <UApp :locale="uiLocale">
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
