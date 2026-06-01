<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const head = useLocaleHead()

useHead({
  htmlAttrs: head.value.htmlAttrs,
  title: 'asd',
  titleTemplate: '%s | Oliver Mak',
  link: [
    ...head.value.link.map(l => ({ id: l.key, rel: l.rel, href: l.href, hreflang: l.hreflang })),
  ],
  meta: [
    ...head.value.meta.map(m => ({ id: m.key, property: m.property, content: m.content })),
  ],
})
</script>
