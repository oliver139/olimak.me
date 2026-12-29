<script setup lang="ts">
interface Props {
  placement: 'header' | 'hero' | 'footer'
}

const props = defineProps<Props>()
const route = useRoute()
const localePath = useLocalePath()
const mounted = useMounted()
const { retroUrl } = useAppConfig()

const href = computed(() => {
  const url = new URL(retroUrl + route.fullPath)
  const prefix = localePath('/')
  if (url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)) {
    url.pathname = url.pathname.slice(prefix.length)
  }

  // The server never receives the fragment. Add it after hydration.
  if (!mounted.value) {
    url.hash = ''
  }
  return url.href
})

const buttonUi = {
  header: { base: 'size-10 p-0', leadingIcon: 'size-6' },
  hero: { base: 'size-12 p-0', leadingIcon: 'size-9' },
  footer: { base: 'flex p-0', leadingIcon: 'size-6' },
}
</script>

<template>
  <UButton
    color="primary"
    variant="ghost"
    icon="i-custom-retro-pc-thin"
    :to="href"
    external
    :prefetch="false"
    :ui="buttonUi[props.placement]"
    :aria-label="$t('site.visitRetro')"
    @click="closeAndSwitchEdition"
  />
</template>

<style scoped>
</style>
