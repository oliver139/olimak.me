<script setup lang="ts">
interface Props {
  toggleStyle?: ThemeToggleStyle
}

defineProps<Props>()
</script>

<template>
  <UButton
    color="primary"
    class="size-10 p-0"
    variant="ghost"
    :icon="$colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
    size="xl"
    :disabled="$colorMode.unknown"
    :aria-label="$colorMode.unknown ? $t('app.theme.switch.theme') : $colorMode.value === 'dark' ? $t('app.theme.switch.light') : $t('app.theme.switch.dark')"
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
