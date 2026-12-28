<script setup lang="ts">
import { creations } from '@/data/creations'
import { pullRequests } from '@/data/pull-requests'

defineSlots<{
  creations?: (props: { items: typeof creations }) => unknown
  pullRequests?: (props: { items: typeof pullRequests }) => unknown
}>()

const { t } = useI18n()
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <h1>{{ title }}</h1>

    <section aria-labelledby="creation-heading">
      <h2 id="creation-heading">{{ t('sideQuests.creation') }}</h2>
      <slot name="creations" :items="creations">
        <CreationList :items="creations" />
      </slot>
    </section>

    <section aria-labelledby="pull-request-heading">
      <h2 id="pull-request-heading">{{ t('sideQuests.pullRequest') }}</h2>
      <slot name="pullRequests" :items="pullRequests">
        <PullRequestList :items="pullRequests" />
      </slot>
    </section>
  </div>
</template>

<style scoped>

</style>
