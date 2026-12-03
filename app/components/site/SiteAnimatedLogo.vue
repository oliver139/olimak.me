<script setup lang="ts">
const props = defineProps<{
  effectType: 'manual' | 'gattai' | 'gattai-spin' | 'hover'
}>()
const isGattaiLoop = computed(() => props.effectType.includes('gattai'))

const svgPaths = {
  o: {
    top: 'M0 69.891L49.913 0h363.328l-49.913 69.891H69.867v410.867L0 578.539z',
    full: 'M0 69.891L49.913 0H500v630.109L450.087 700H0zm69.867 0v560.218h360.321V69.891z',
  },
  l: {
    normal: 'M0 97.737L69.891 0L69.891 630.109H500L500 700H0z',
    skew: 'M500 0L500 120.805L135.742 630.109H500L450.087 700H0z',
  },
  i: {
    short: 'M430.188 338.734L500 240.953v319.32h-69.812z',
    long: 'M430.188 97.737L500 0v700h-69.812z',
  },
} as const

const easeInOut = '0.42 0 0.58 1'
const linear = '0 0 1 1'
// Keep each 1.25s pass and hold the letters apart for the spin and unwind in between.
const timing = computed(() => ({
  dur: isGattaiLoop.value ? '4s' : '2.5s',
  repeatCount: 'indefinite',
  calcMode: 'spline',
  keyTimes: isGattaiLoop.value ? '0;0.046875;0.28125;0.71875;0.953125;1' : '0;0.075;0.45;0.55;0.925;1',
  keySplines: `${linear};${easeInOut};${linear};${easeInOut};${linear}`,
}))

const svg = useTemplateRef<SVGSVGElement>('svg')
const isHovered = useElementHover(svg)
</script>

<template>
  <svg
    ref="svg"
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="effectType === 'hover' && isHovered ? '0 0 1560 700' : '0 0 500 700'"
    class="overflow-visible fill-(--ui-text,#231f20)"
    :class="{ 'hover-effect': props.effectType === 'hover' }"
    :style="{
      '--o-top': 'path(\'M0 69.891L49.913 0h363.328l-49.913 69.891H69.867v410.867L0 578.539z\')',
      '--o-full': 'path(\'M0 69.891L49.913 0H500v630.109L450.087 700H0zm69.867 0v560.218h360.321V69.891z\')',
      '--l-normal': 'path(\'M0 97.737L69.891 0L69.891 630.109H500L500 700H0z\')',
      '--l-skew': 'path(\'M500 0L500 120.805L135.742 630.109H500L450.087 700H0z\')',
      '--i-short': 'path(\'M430.188 338.734L500 240.953v319.32h-69.812z\')',
      '--i-long': 'path(\'M430.188 97.737L500 0v700h-69.812z\')',
      '--l-shape': 'var(--l-skew)',
      '--i-shape': 'var(--i-short)',
    }"
  >
    <g>
      <animateTransform
        v-if="isGattaiLoop"
        attributeName="transform"
        type="rotate"
        :dur="timing.dur"
        repeatCount="indefinite"
        calcMode="spline"
        values="0 250 350;0 250 350;360 250 350;0 250 350;0 250 350"
        keyTimes="0;0.3125;0.5;0.6875;1"
        :keySplines="`${linear};${easeInOut};${easeInOut};${linear}`"
      />

      <!-- -800, 400 -->
      <g class="letter-o">
        <animateMotion v-if="isGattaiLoop" v-bind="timing" path="M0 0H-800" keyPoints="1;1;0;0;1;1" />
        <path class="o-top" :d="svgPaths.o.top" />
        <path class="o-full" :class="{ 'transition-none': isGattaiLoop }" :d="svgPaths.o.full" opacity="0">
          <animate v-if="isGattaiLoop" v-bind="timing" attributeName="opacity" values="1;1;0;0;1;1" />
        </path>
      </g>

      <path class="letter-l" :d="svgPaths.l.skew">
        <animate
          v-if="isGattaiLoop"
          v-bind="timing"
          attributeName="d"
          :values="[svgPaths.l.normal, svgPaths.l.normal, svgPaths.l.skew, svgPaths.l.skew, svgPaths.l.normal, svgPaths.l.normal].join(';')"
          keyPoints="1;1;0;0;1;1"
        />
      </path>

      <path class="letter-i" :d="svgPaths.i.short">
        <animate
          v-if="isGattaiLoop"
          v-bind="timing"
          attributeName="d"
          :values="[svgPaths.i.long, svgPaths.i.long, svgPaths.i.short, svgPaths.i.short, svgPaths.i.long, svgPaths.i.long].join(';')"
          keyPoints="1;1;0;0;1;1"
        />
        <animateMotion v-if="isGattaiLoop" v-bind="timing" path="M0 0H400" keyPoints="1;1;0;0;1;1" />
      </path>
    </g>
  </svg>
</template>

<style lang="postcss" scoped>
svg.hover-effect {
  transition: all .4s ease;
  path {
    transition: all .4s ease;
  }
  &:hover {
    .o-full {
      opacity: 1;
    }
    .letter-l {
      translate: 750px 0;
      d: var(--l-normal);
    }
    .letter-i {
      translate: 1050px 0;
      d: var(--i-long);
    }
  }
}
</style>
