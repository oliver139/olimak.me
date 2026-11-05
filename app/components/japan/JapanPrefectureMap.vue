<script setup lang="ts">
import type { JapanPrefectureCode, JapanVisits, JapanVisitStatus } from '~/data/japan-prefectures'
import { japanPrefectures } from '~/data/japan-prefectures'

interface Props {
  visits?: JapanVisits
}

const props = withDefaults(defineProps<Props>(), {
  visits: () => ({}),
})

const { t } = useI18n()
const id = useId()
const patternId = `${id}-partial`
const activePrefecture = shallowRef<JapanPrefectureCode | null>(null)
const statuses: JapanVisitStatus[] = ['unvisited', 'partial', 'visited']
const fills: Record<JapanVisitStatus, string> = {
  unvisited: 'none',
  partial: `url(#${patternId})`,
  visited: 'currentColor',
}

const prefectures = computed(() => japanPrefectures.map((prefecture) => {
  const status = props.visits[prefecture.code] ?? 'unvisited'

  return {
    ...prefecture,
    status,
    label: t('unlockJapan.prefectureLabel', {
      name: t(`unlockJapan.prefectures.${prefecture.code}`),
      status: t(`unlockJapan.status.${status}`),
    }),
  }
}))

function updateTooltip(code: JapanPrefectureCode, open: boolean) {
  if (open) {
    activePrefecture.value = code
  } else if (activePrefecture.value === code) {
    activePrefecture.value = null
  }
}
</script>

<template>
  <figure class="space-y-6 text-default">
    <svg
      viewBox="-24 -24 2048 2048"
      class="block h-auto w-full"
      role="group"
      :aria-labelledby="`${id}-title`"
      :aria-describedby="`${id}-instructions`"
    >
      <title :id="`${id}-title`">{{ $t('unlockJapan.mapTitle') }}</title>
      <defs>
        <pattern :id="patternId" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M-4 4 4-4M0 16 16 0M12 20 20 12" fill="none" stroke="currentColor" stroke-width="3" />
        </pattern>
      </defs>

      <UTooltip
        v-for="prefecture in prefectures"
        :key="prefecture.code"
        :text="prefecture.label"
        :open="activePrefecture === prefecture.code"
        :delay-duration="0"
        :disable-closing-trigger="true"
        :content="{ side: 'top' }"
        :ui="{ content: 'motion-reduce:animate-none' }"
        @update:open="updateTooltip(prefecture.code, $event)"
        @click="activePrefecture = prefecture.code"
        @keydown.enter.prevent="activePrefecture = prefecture.code"
        @keydown.space.prevent="activePrefecture = prefecture.code"
        @keydown.esc="activePrefecture = null"
      >
        <path
          :d="prefecture.d"
          :data-prefecture="prefecture.code"
          :data-visit-status="prefecture.status"
          :fill="fills[prefecture.status]"
          :stroke="prefecture.status === 'visited' ? 'var(--ui-bg)' : 'currentColor'"
          stroke-width="1"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
          pointer-events="all"
          tabindex="0"
          role="button"
          class="cursor-pointer hover:opacity-70 focus-visible:stroke-3 focus-visible:outline-none"
          :aria-label="prefecture.label"
        />
      </UTooltip>
    </svg>

    <figcaption class="space-y-4">
      <p :id="`${id}-instructions`" class="text-sm/relaxed text-muted">{{ $t('unlockJapan.mapInstructions') }}</p>
      <ul
        class="
          flex flex-wrap gap-x-6 gap-y-3 text-sm
          text-toned
        "
        :aria-label="$t('unlockJapan.mapLegend')"
      >
        <li v-for="status in statuses" :key="status" class="flex items-center gap-2">
          <svg viewBox="0 0 48 48" class="size-5 shrink-0 text-default" aria-hidden="true">
            <rect
              x="2"
              y="2"
              width="44"
              height="44"
              :fill="fills[status]"
              stroke="currentColor"
              stroke-width="2"
            />
          </svg>
          <span>{{ $t(`unlockJapan.status.${status}`) }}</span>
        </li>
      </ul>
    </figcaption>
  </figure>
</template>

<style scoped>

</style>
