<script setup lang="ts">
import type { PullRequest } from '@/types/pull-request'

interface Props {
  items: readonly PullRequest[]
}

defineProps<Props>()

const { t, localeProperties } = useI18n()

// GitHub Primer foreground colors for the default light and dark themes.
const prStatusIcon: Record<PullRequest['status'], { name: string, class: string }> = {
  open: { name: 'i-lucide-git-pull-request', class: 'text-[#1a7f37] dark:text-[#3fb950]' },
  draft: { name: 'i-lucide-git-pull-request-draft', class: 'text-[#59636e] dark:text-[#9198a1]' },
  merged: { name: 'i-lucide-git-merge', class: 'text-[#8250df] dark:text-[#ab7df8]' },
  closed: { name: 'i-lucide-git-pull-request-closed', class: 'text-[#d1242f] dark:text-[#f85149]' },
}
</script>

<template>
  <ul v-if="items.length" class="space-y-3 underline-offset-4 lg:w-7/12 lg:min-w-225">
    <li
      v-for="pr in items"
      :key="pr.url"
      class="
        mb-4 flex items-center gap-3 border-b
        pb-4
        sssm:gap-5
      "
    >
      <div class="repo-avatar shrink-0">
        <a :href="`https://github.com/${pr.owner}/${pr.repositoryName}`" target="_blank" class="relative block size-12 transition-all ssm:size-20">
          <svg
            viewBox="0 0 10 10"
            class="overflow-visible max-ssm:hidden"
            fill="transparent"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M1.5 0H10V8.5L8.5 10H0V1.5Z" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" />
          </svg>
          <img :src="pr.ownerAvatarUrl" class="ssm:absolute ssm:middle ssm:center ssm:size-15" :alt="t('sideQuests.avatar', { repository: `${pr.owner}/${pr.repositoryName}` })">
        </a>
      </div>

      <div class="min-w-0 grow space-y-1">
        <div class="flex items-start gap-2">
          <UIcon v-bind="prStatusIcon[pr.status]" class="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <a :href="pr.url" :title="pr.title" class="truncate hover:underline" target="_blank">{{ pr.title }}</a>
        </div>
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a
            :href="`https://github.com/${pr.owner}/${pr.repositoryName}`"
            :title="`${pr.owner}/${pr.repositoryName}`"
            class="truncate hover:underline"
            target="_blank"
          >
            <span class="text-muted">{{ pr.owner }}</span>
            <span class="ssm:mx-1">/</span>
            <span>{{ pr.repositoryName }}</span>
          </a>
          <span class="inline-flex items-center gap-1 text-muted max-sm:hidden">
            <UIcon name="i-lucide-star" aria-hidden="true" />
            <span class="sr-only">{{ t('sideQuests.stars') }}</span>
            {{ pr.stars }}
          </span>
        </div>
      </div>

      <div class="shrink-0 space-y-1 text-end">
        <!-- <div lang="en" class="font-medium capitalize">{{ pr.status }}</div> -->

        <a
          :href="pr.url"
          class="block hover:underline"
          target="_blank"
        >#{{ pr.number }}
        </a>
        <NuxtTime
          class="block text-muted"
          :datetime="pr.createdAt"
          :locale="localeProperties.language"
          relative
          title
        />
      </div>
    </li>
  </ul>
  <p v-else>{{ t('sideQuests.empty') }}</p>
</template>

<style scoped>

</style>
