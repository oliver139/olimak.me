<script setup lang="ts">
import type { PullRequest } from '@/types/pull-request'

interface Props {
  items: readonly PullRequest[]
}

const props = defineProps<Props>()

defineSlots<{
  statusIcon?: (props: { status: PullRequest['status'] }) => unknown
  starIcon?: () => unknown
}>()

const { t, localeProperties } = useI18n()

// Hydrate from the server's timestamp, then share one clock across all rows.
const now = useState('pull-request-list-now', Date.now)
const visibility = useDocumentVisibility()
const { pause, resume } = useIntervalFn(() => {
  now.value = Date.now()
}, 60_000, { immediate: false, immediateCallback: true })

onMounted(() => {
  watch(() => visibility.value === 'visible' && props.items.length > 0, (active) => {
    if (active) {
      resume()
    } else {
      pause()
    }
  }, { immediate: true })
})

// Match NuxtTime's unit boundaries and rounding, including 30-day months.
const units = [
  { unit: 'second', seconds: 1, limit: 60 },
  { unit: 'minute', seconds: 60, limit: 60 },
  { unit: 'hour', seconds: 3600, limit: 24 },
  { unit: 'day', seconds: 86_400, limit: 30 },
  { unit: 'month', seconds: 2_592_000, limit: 12 },
] as const
const year = { unit: 'year', seconds: 31_536_000 } as const
const formatter = computed(() => new Intl.RelativeTimeFormat(localeProperties.value.language))
const rows = computed(() => props.items.map((pr) => {
  const date = new Date(pr.createdAt)
  const diff = (date.getTime() - now.value) / 1000
  const { unit, seconds } = units.find(item => Math.abs(diff) < item.seconds * item.limit) ?? year

  return {
    pr,
    isoDate: date.toISOString(),
    relativeDate: formatter.value.format(Math.round(diff / seconds), unit),
  }
}))

// GitHub Primer foreground colors for the default light and dark themes.
const prStatusIcon: Record<PullRequest['status'], { name: string, class: string }> = {
  open: { name: 'i-lucide-git-pull-request', class: 'text-[#1a7f37] dark:text-[#3fb950]' },
  draft: { name: 'i-lucide-git-pull-request-draft', class: 'text-[#59636e] dark:text-[#9198a1]' },
  merged: { name: 'i-lucide-git-merge', class: 'text-[#8250df] dark:text-[#ab7df8]' },
  closed: { name: 'i-lucide-git-pull-request-closed', class: 'text-[#d1242f] dark:text-[#f85149]' },
}
</script>

<template>
  <ul v-if="rows.length" class="space-y-3 underline-offset-4 lg:w-7/12 lg:min-w-225">
    <li
      v-for="{ pr, isoDate, relativeDate } in rows"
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
          <slot name="statusIcon" :status="pr.status">
            <UIcon v-bind="prStatusIcon[pr.status]" class="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          </slot>
          <a :href="pr.url" :title="pr.title" class="truncate hover:underline" target="_blank">{{ pr.title }}</a>
        </div>
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a
            :href="`https://github.com/${pr.owner}/${pr.repositoryName}`"
            :title="`${pr.owner}/${pr.repositoryName}`"
            class="repo-name truncate hover:underline"
            target="_blank"
          >
            <span class="text-muted">{{ pr.owner }}</span>
            <span class="ssm:mx-1">/</span>
            <span>{{ pr.repositoryName }}</span>
          </a>
          <span class="inline-flex items-center gap-1 text-muted max-sm:hidden">
            <slot name="starIcon">
              <UIcon name="i-lucide-star" aria-hidden="true" />
            </slot>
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
        <time class="block text-muted" :datetime="isoDate" :title="isoDate">{{ relativeDate }}</time>
      </div>
    </li>
  </ul>
  <p v-else>{{ t('sideQuests.empty') }}</p>
</template>

<style scoped>

</style>
