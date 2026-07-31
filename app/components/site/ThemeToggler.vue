<template>
  <UButton
    color="primary"
    class="
      size-10 items-center justify-center rounded-none p-0
      font-serif
    "
    icon="i-bx-moon"
    :aria-label="$colorMode.preference === 'dark' ? $t('app.theme.switch.light') : $t('app.theme.switch.dark')"
    @click="toggleDark"
  >
    <!-- Icons container with transition -->
    <!-- <div class="relative z-10 flex items-center justify-center">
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
    </div> -->
  </UButton>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
