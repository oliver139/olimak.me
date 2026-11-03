<!-- eslint-disable vue/no-multiple-template-root -->
<script setup lang="ts">
</script>

<template>
  <section
    class="
      flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col p-4
      sm:p-6
      lg:p-12 lg:px-8
    "
  >
    <slot />
  </section>
</template>

<style lang="postcss" scoped>

</style>
