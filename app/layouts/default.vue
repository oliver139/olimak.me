<!-- eslint-disable vue/no-multiple-template-root -->
<script setup lang="ts">
defineProps<{
  noYPadding?: boolean
}>()
</script>

<template>
  <UContainer
    as="section"
    class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col transition-[padding]"
    :class="!noYPadding && 'py-4 sm:py-6 lg:py-12'"
  >
    <slot />
  </UContainer>
</template>

<style lang="postcss" scoped>

</style>
