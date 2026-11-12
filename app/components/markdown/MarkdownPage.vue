<script setup lang="ts">
interface Props {
  frontmatter: {
    title: string
    description: string
  }
}

const props = defineProps<Props>()
const { t } = useI18n()
const title = computed(() => t(props.frontmatter.title))
const description = computed(() => t(props.frontmatter.description))

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <div class="max-w-3xl space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ description }}</p>
    </div>

    <div
      class="
        [&_a]:underline [&_a]:underline-offset-4
        [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4
        [&_a:hover]:text-muted
        [&_li]:leading-relaxed
        [&_ul]:list-disc [&_ul]:space-y-4 [&_ul]:pl-5
      "
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>

</style>
