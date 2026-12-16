<script setup lang="ts">
import { creations } from '@/data/creations'
import pullRequests from '@/data/pull-requests.json'

const { t, localeProperties } = useI18n()
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <h1>{{ title }}</h1>

    <section aria-labelledby="creation-heading">
      <h2 id="creation-heading">{{ t('sideQuests.creation') }}</h2>
      <ul class="flex flex-wrap gap-4">
        <li v-for="product in creations" :key="product.id">
          <CreationPreview :product="product" />
        </li>
      </ul>
    </section>

    <section aria-labelledby="pull-request-heading">
      <h2 id="pull-request-heading">{{ t('sideQuests.pullRequest') }}</h2>
      <ul v-if="pullRequests.length" class="space-y-3 wrap-anywhere">
        <li v-for="pr in pullRequests" :key="pr.url">
          <a :href="pr.ownerAvatarUrl" class="block w-fit text-sm text-muted hover:underline" :aria-label="t('sideQuests.avatar', { repository: pr.repository })">{{ pr.ownerAvatarUrl }}</a>
          <a :href="`https://github.com/${pr.repository}`" class="hover:underline">{{ pr.repository }}</a>
          <a :href="pr.url" class="mx-2 hover:underline">#{{ pr.number }} {{ pr.title }}</a>
          <NuxtTime
            :datetime="pr.createdAt"
            :locale="localeProperties.language"
            relative
            title
            class="text-muted"
          />
        </li>
      </ul>
      <p v-else>{{ t('sideQuests.empty') }}</p>
    </section>
  </div>
</template>

<style scoped>

</style>
