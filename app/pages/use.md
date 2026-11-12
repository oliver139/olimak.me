<script setup lang="ts">
const { t } = useI18n()
const title = computed(() => t('site.menu.use'))
const description = computed(() => t('use.description'))

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<div class="max-w-3xl space-y-10 [&_ul]:list-disc [&_ul]:space-y-4 [&_ul]:pl-5 [&_li]:leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-muted [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4">

<div>
  <h1 class="mb-6">{{ title }}</h1>
  <p class="text-lg">{{ description }}</p>
</div>

- **{{ t('use.items.editor.label') }}** — {{ t('use.items.editor.description') }} [{{ t('use.items.editor.link') }}](https://code.visualstudio.com/)
- **{{ t('use.items.development.label') }}** — {{ t('use.items.development.description') }} [{{ t('use.items.development.link') }}](https://nuxt.com/)
- **{{ t('use.items.desk.label') }}** — {{ t('use.items.desk.description') }} [{{ t('use.items.desk.link') }}](https://www.keychron.com/)
- **{{ t('use.items.everyday.label') }}** — {{ t('use.items.everyday.description') }} [{{ t('use.items.everyday.link') }}](https://www.muji.com/)

</div>
