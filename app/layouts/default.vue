<!-- eslint-disable vue/no-multiple-template-root -->
<script setup lang="ts">
interface Props {
  padded?: boolean
}

const { padded = true } = defineProps<Props>()
</script>

<template>
  <div>
    <!-- <SiteHeader /> -->
    <main class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col" :class="{ 'p-4 sm:p-6 lg:p-12': padded }">
      <slot />
    </main>
    <!-- <SiteFooter /> -->
  </div>
</template>

<style lang="postcss" scoped>

</style>
