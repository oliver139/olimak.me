<script setup lang="ts">
const route = useRoute()
const routeBaseName = useRouteBaseName()
const pageName = computed(() => String(routeBaseName(route) ?? ''))
const isHomePage = computed(() => pageName.value === 'index')
const isErrorPage = !!useSlots().notFound

const uiLocale = await useSiteUiLocale()

// The error page supplies its own title and language metadata.
if (!isErrorPage) {
  useSiteSeo(pageName)
}
</script>

<template>
  <UApp :locale="uiLocale" :toaster="null">
    <SiteHeader />
    <NuxtRouteAnnouncer />

    <NuxtLayout v-if="isErrorPage" name="default" is-error-page>
      <slot name="notFound" />
    </NuxtLayout>

    <NuxtPage v-else v-slot="{ Component }" :page-key="page => String(routeBaseName(page) ?? page.path)" :transition="{ name: 'page', mode: 'out-in' }">
      <div>
        <!-- The page transition needs an element because NuxtLayout renders Suspense. -->
        <NuxtLayout>
          <component :is="Component" />
        </NuxtLayout>
      </div>
    </NuxtPage>

    <SiteBackground :wave-active="isHomePage || isErrorPage" />
  </UApp>
</template>

<style scoped>
</style>
