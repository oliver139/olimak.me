<script setup lang="ts">
import { creations } from '@/data/creations'
import { pullRequests } from '@/data/pull-requests'

const { t } = useI18n()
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
      <PullRequestList :items="pullRequests" />
    </section>
  </div>
</template>

<style scoped>

</style>
