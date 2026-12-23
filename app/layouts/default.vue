<script setup lang="ts">
interface Props {
  noYPadding?: boolean
  showFooter?: boolean
  isErrorPage?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showFooter: true,
})
</script>

<template>
  <div class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col">
    <UMain :class="props.isErrorPage && 'flex flex-col'">
      <UContainer
        as="section"
        class="flex flex-col transition-[padding]"
        :class="[
          !props.noYPadding && 'py-4 sm:py-6 lg:py-12',
          props.isErrorPage && 'grow',
        ]"
      >
        <slot />
      </UContainer>
    </UMain>

    <SiteFooter v-if="props.showFooter || props.isErrorPage" />
  </div>
</template>

<style scoped>
</style>
