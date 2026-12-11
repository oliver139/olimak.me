<script setup lang="ts">
import type { JapanPrefectureCode, JapanVisits, JapanVisitStatus } from '@/data/japan-prefectures'
import { japanPrefectures } from '@/data/japan-prefectures'

interface Props {
  visits: JapanVisits
}

const props = defineProps<Props>()

const { t } = useI18n()
const id = useId()
const patternId = `${id}-partial`
const activePrefecture = shallowRef<JapanPrefectureCode | null>(null)
const tooltipReference = shallowRef<SVGElement>()
const isTooltipOpen = shallowRef(false)
const statuses: JapanVisitStatus[] = ['unvisited', 'partial', 'visited']
const fills: Record<JapanVisitStatus, string> = {
  unvisited: 'none',
  partial: `url(#${patternId})`,
  visited: 'currentColor',
}

const prefectures = computed(() => japanPrefectures.map((prefecture) => {
  const status = props.visits[prefecture.code]

  return {
    ...prefecture,
    status,
    label: t('unlockJapan.prefectureLabel', {
      name: t(`unlockJapan.prefectures.${prefecture.code}`),
      status: t(`unlockJapan.status.${status}`),
    }),
  }
}))

const tooltipText = computed(() => prefectures.value.find(prefecture => prefecture.code === activePrefecture.value)?.label)

function openTooltip(code: JapanPrefectureCode, event: Event) {
  if (!(event.currentTarget instanceof SVGElement)) {
    return
  }

  tooltipReference.value = event.currentTarget
  activePrefecture.value = code
  isTooltipOpen.value = true
}

function onTooltipPointerDownOutside(event: Event) {
  // The SVG anchor lives outside the tooltip's own trigger tree.
  if (event.target instanceof Node && tooltipReference.value?.contains(event.target)) {
    event.preventDefault()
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

      <g
        v-for="prefecture in prefectures"
        :key="prefecture.code"
        tabindex="-1"
        @pointerenter="openTooltip(prefecture.code, $event)"
        @pointerleave="isTooltipOpen = $event.pointerType === 'touch' && isTooltipOpen"
        @focusin="openTooltip(prefecture.code, $event)"
        @focusout="isTooltipOpen = false"
        @click="openTooltip(prefecture.code, $event)"
        @keydown.enter.prevent="openTooltip(prefecture.code, $event)"
        @keydown.space.prevent="openTooltip(prefecture.code, $event)"
        @keydown.esc="isTooltipOpen = false"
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
          class="cursor-pointer hover:opacity-80 focus-visible:stroke-3 focus-visible:outline-none"
          :aria-label="prefecture.label"
          :aria-describedby="isTooltipOpen && activePrefecture === prefecture.code ? `${id}-tooltip` : undefined"
        />
      </g>
    </svg>

    <!-- Keep tooltip HTML outside the SVG namespace, including its teleported content. -->
    <UTooltip
      v-if="isTooltipOpen"
      :key="activePrefecture ?? id"
      v-model:open="isTooltipOpen"
      :reference="tooltipReference"
      :text="tooltipText"
      :content="{ side: 'top', onPointerDownOutside: onTooltipPointerDownOutside }"
      :ui="{ content: 'motion-reduce:animate-none' }"
    >
      <template #content>
        <span :id="`${id}-tooltip`">{{ tooltipText }}</span>
      </template>
    </UTooltip>

    <figcaption class="space-y-4 text-center">
      <p :id="`${id}-instructions`" class="text-sm/relaxed text-muted">{{ $t('unlockJapan.mapInstructions') }}</p>
      <ul
        class="
          flex flex-wrap justify-center gap-x-6 gap-y-3
          text-sm text-toned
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
