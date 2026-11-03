<script setup lang="ts">
interface Props {
  waveActive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  waveActive: false,
})
const preferredMotion = usePreferredReducedMotion()
const isWaveRunning = shallowRef(false)

// Start after hydration so browser preferences do not change the initial markup.
onMounted(() => {
  watch([() => props.waveActive, preferredMotion], ([active, motion]) => {
    if (motion === 'reduce') {
      isWaveRunning.value = false
    } else if (active) {
      isWaveRunning.value = true
    }
    // Otherwise, leave the current wave running until its cycle ends.
  }, { immediate: true })
})

function onWaveIteration() {
  if (!props.waveActive) {
    isWaveRunning.value = false
  }
}
</script>

<template>
  <div id="site-bg" class="pointer-events-none fixed inset-0 -left-3 -z-1" aria-hidden="true">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      class="block"
      focusable="false"
    >
      <defs>
        <pattern id="site-bg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <g stroke="var(--site-bg-line-color)" stroke-width="1.5" stroke-dasharray="4 4" stroke-linecap="butt">
            <line x1="1" y1="1" x2="39" y2="1" />
            <line x1="1" y1="1" x2="1" y2="39" />
          </g>
        </pattern>
        <mask
          id="site-bg-grid-mask"
          x="0"
          y="0"
          width="100%"
          height="100%"
          maskUnits="userSpaceOnUse"
          mask-type="alpha"
        >
          <rect width="100%" height="100%" fill="url(#site-bg-grid)" />
        </mask>
        <filter
          id="site-bg-wave-soften"
          x="0"
          y="0"
          width="100%"
          height="100%"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#site-bg-grid)" />
      <g mask="url(#site-bg-grid-mask)">
        <circle
          class="site-bg-wave"
          :class="{ 'is-running': isWaveRunning }"
          cx="0"
          cy="100%"
          r="0"
          fill="none"
          filter="url(#site-bg-wave-soften)"
          @animationiteration="onWaveIteration"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
#site-bg {
  --site-bg-line-color: light-dark(var(--color-neutral-300), var(--color-neutral-700));
  --site-bg-fade: radial-gradient(ellipse 80% 80% at 0% 100%, #000 50%, transparent 90%);
  --site-bg-wave-color: light-dark(var(--color-neutral-500), var(--color-neutral-400));
  --site-bg-wave-width: 80px;
  /* Duration and interval are in seconds, without a unit suffix. */
  --site-bg-wave-duration: 8;
  --site-bg-wave-interval: 0;
  --site-bg-wave-cycle: calc(var(--site-bg-wave-duration) + var(--site-bg-wave-interval));
  --site-bg-wave-active-end: calc(var(--site-bg-wave-duration) / var(--site-bg-wave-cycle) * 100%);
  mask-image: var(--site-bg-fade);
  -webkit-mask-image: var(--site-bg-fade);
}

.site-bg-wave {
  stroke: var(--site-bg-wave-color);
  stroke-width: var(--site-bg-wave-width);
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .site-bg-wave.is-running {
    /* Complete the wave during its duration, then hold it invisible for the interval. */
    animation-name: grid-arc-wave, grid-arc-fade;
    animation-duration: calc(var(--site-bg-wave-cycle) * 1s);
    animation-timing-function:
      linear(0, 1 var(--site-bg-wave-active-end), 1),
      linear(
        0,
        0.8 calc(var(--site-bg-wave-active-end) * 0.12),
        0.5 calc(var(--site-bg-wave-active-end) * 0.8),
        0 var(--site-bg-wave-active-end),
        0
      );
    animation-iteration-count: infinite;
  }
}

@keyframes grid-arc-wave {
  0% {
    r: 0px;
  }
  100% {
    r: 150vmax;
  }
}

@keyframes grid-arc-fade {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
