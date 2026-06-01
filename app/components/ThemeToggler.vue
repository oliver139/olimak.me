<template>
  <Button
    type="button"
    class="
      inline-flex size-10 items-center justify-center rounded-none
      duration-200
      hover:bg-surface-800 hover:text-surface-50
    "
    variant="text"
    :aria-label="$colorMode.preference === 'dark' ? $t('app.theme.switch.light') : $t('app.theme.switch.dark')"
    @click="toggleDark"
  >
    <!-- Icons container with transition -->
    <div class="relative z-10 flex items-center justify-center">
      <div
        v-if="$colorMode.value === 'dark'"
        key="dark"
        class="flex items-center justify-center"
      >
        <Icon name="bx:moon" class="size-6" />
      </div>
      <div
        v-else
        key="light"
        class="flex items-center justify-center"
      >
        <Icon name="bx:sun" class="size-6" />
      </div>
    </div>
  </Button>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
