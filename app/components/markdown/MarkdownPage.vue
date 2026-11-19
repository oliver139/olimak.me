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
  <div class="space-y-8">
    <div>
      <h1>{{ title }}</h1>
      <p class="text-lg">{{ description }}</p>
    </div>

    <div
      class="
        [&_a]:underline [&_a]:underline-offset-4
        [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4
        [&_a:hover]:text-muted
        [&_h2]:mt-8
        [&_li]:leading-relaxed
        [&_s]:text-dimmed
        [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-4 [&_ul]:pl-5
      "
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>

</style>
