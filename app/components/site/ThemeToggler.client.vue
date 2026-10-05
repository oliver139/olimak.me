<template>
  <UButton
    color="primary"
    class="size-10 p-0"
    variant="ghost"
    :icon="$colorMode.value === 'dark' ? 'i-bx-moon' : 'i-bx-sun'"
    :aria-label="$colorMode.value === 'dark' ? $t('app.theme.switch.light') : $t('app.theme.switch.dark')"
    @click="toggleDark"
  />
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
