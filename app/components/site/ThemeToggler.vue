<script setup lang="ts">
interface Props {
  toggleStyle?: ThemeToggleStyle
}

defineProps<Props>()

// The async shell can resolve after Nuxt has read the saved color mode.
const mounted = useMounted()
const colorMode = useColorMode()
const mode = computed(() => mounted.value && !colorMode.unknown
  ? colorMode.value
  : undefined)
</script>

<template>
  <UButton
    color="primary"
    class="size-10 p-0"
    variant="ghost"
    :icon="mode === 'light' ? 'i-lucide-sun' : 'i-lucide-moon'"
    size="xl"
    :disabled="!mode"
    :aria-label="!mode ? $t('app.theme.switch.theme') : mode === 'dark' ? $t('app.theme.switch.light') : $t('app.theme.switch.dark')"
    @click="toggleDark($event, toggleStyle)"
  >
    <!-- <template #leading="{ ui }">
      <UIcon
        name="i-lucide-sun"
        :class="ui.leadingIcon()"
        class="dark:hidden"
        aria-hidden="true"
      />
      <UIcon
        name="i-lucide-moon"
        :class="ui.leadingIcon()"
        class="hidden dark:inline-block"
        aria-hidden="true"
      />
    </template> -->
  </UButton>
</template>

<style scoped>
</style>
